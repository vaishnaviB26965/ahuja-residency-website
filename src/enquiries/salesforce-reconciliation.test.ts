import assert from "node:assert/strict";
import test from "node:test";
import { prepareSalesforceLead } from "./salesforce-mapping.ts";
import { reconcileSalesforceLead } from "./salesforce-reconciliation.ts";
import { createSalesforceLead, ProviderRequestError } from "./provider-clients.ts";

const context = { reference: "enq-duplicate-test", submittedAt: new Date("2026-10-24T12:00:00Z"),
  pageUrl: "https://example.invalid/contact-us/", locale: "en" as const, campaign: {},
  privacyNoticeVersion: "synthetic-only", noticeAcknowledgedAt: new Date("2026-10-24T12:00:00Z") };
const input = { kind: "contact", fullName: "TEST Duplicate", email: "o'hara\\test@example.invalid", phone: "00123456789", service: "hotels", query: "Synthetic" };
const draft = prepareSalesforceLead(input, context);
const record = { Id: "00Q000000000001AAA", Description: draft.fields.Description,
  RecordTypeId: draft.fields.RecordTypeId, IsConverted: false, IsDeleted: false };
const reply = (records: unknown[]) => (async () => Response.json({ totalSize: records.length, done: true, records })) as typeof fetch;
const now = Date.parse("2026-10-25T12:00:00Z");

test("reconciliation performs only a bounded same-org GET and requires the complete saved reference/fingerprint", async () => {
  let calls = 0;
  const result = await reconcileSalesforceLead(draft, "synthetic-token", (async (url, init) => {
    calls++;
    const target = new URL(url as URL);
    assert.equal(target.origin, draft.instanceUrl);
    assert.equal(target.pathname, "/services/data/v68.0/queryAll/");
    const query = target.searchParams.get("q")!;
    assert.ok(query.includes("Email='o\\'hara\\\\test@example.invalid'"));
    assert.match(query, /CreatedDate>=2026-10-24T11:55:00\.000Z/);
    assert.match(query, /LIMIT 201$/);
    assert.doesNotMatch(query, /Description\s*[=]|Lead__c/);
    assert.equal(init?.method, "GET"); assert.equal(init?.body, undefined);
    assert.equal(init?.redirect, "error"); assert.equal(init?.cache, "no-store"); assert.ok(init?.signal);
    return Response.json({ totalSize: 1, done: true, records: [record] });
  }) as typeof fetch, now);
  assert.equal(calls, 1);
  assert.deepEqual(result, { status: "matched", leadId: record.Id, converted: false, automaticRetryAllowed: false });
  assert.doesNotMatch(JSON.stringify(result), /synthetic-token|example.invalid|Description|TEST Duplicate/);
});

test("the same email never merges unrelated submissions and no lookup result enables automatic retry", async () => {
  const cases: [unknown[], string][] = [
    [[], "not-found"], [[{ ...record, Description: "Another enquiry with the same guest email" }], "not-found"],
    [[record, record], "ambiguous"], [[{ ...record, Description: String(record.Description).replace(draft.fingerprint, "0".repeat(64)) }], "changed"],
    [[{ ...record, IsDeleted: true }], "removed"], [Array.from({ length: 201 }, () => record), "ambiguous"],
  ];
  for (const [records, status] of cases) {
    const result = await reconcileSalesforceLead(draft, "synthetic", reply(records), now);
    assert.equal(result.status, status); assert.equal(result.automaticRetryAllowed, false);
  }
  assert.deepEqual(await reconcileSalesforceLead(draft, "synthetic", reply([{ ...record, IsConverted: true }]), now),
    { status: "matched", leadId: record.Id, converted: true, automaticRetryAllowed: false });
});

test("invalid drafts cannot query, long-email fallback stays bounded, and unavailable/paginated reads remain held", async () => {
  await assert.rejects(reconcileSalesforceLead({ ...draft, fields: { ...draft.fields, Email: "tampered@example.invalid" } }, "synthetic",
    (async () => { assert.fail("must not call Salesforce"); }) as typeof fetch, now));
  const longEmail = prepareSalesforceLead({ ...input, email: `${"x".repeat(70)}@example.invalid` }, context);
  await reconcileSalesforceLead(longEmail, "synthetic", (async url => {
    const query = new URL(url as URL).searchParams.get("q")!;
    assert.match(query, /WHERE LastName='TEST Duplicate'/);
    return Response.json({ totalSize: 0, done: true, records: [] });
  }) as typeof fetch, now);
  for (const http of [
    (async () => Response.json({ totalSize: 300, done: false, records: [record], nextRecordsUrl: "https://foreign.invalid" })),
    (async () => new Response("private response", { status: 403 })),
    (async () => new Response("private malformed body")),
    (async () => { throw new Error("private token and profile"); }),
  ] as typeof fetch[]) {
    assert.deepEqual(await reconcileSalesforceLead(draft, "synthetic", http, now),
      { status: "unavailable", automaticRetryAllowed: false });
  }
});

test("Salesforce Block duplicate rejections remain held even when Allow alerts are acknowledged", async () => {
  await assert.rejects(createSalesforceLead({ accessToken: "synthetic", draft }, (async (url, init) => {
    assert.equal(new URL(url as URL).pathname, "/services/data/v68.0/sobjects/Lead/");
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init?.headers).get("sforce-duplicate-rule-header"),
      "allowSave=true; includeRecordDetails=false; runAsCurrentUser=true");
    return Response.json([{ errorCode: "DUPLICATES_DETECTED", message: "private guest details", duplicateResult: { private: true } }], { status: 400 });
  }) as typeof fetch), (error: unknown) => {
    assert.ok(error instanceof ProviderRequestError);
    assert.equal(error.reason, "salesforce-duplicate"); assert.equal(error.outcome, "rejected"); assert.equal(error.retryable, false);
    assert.doesNotMatch(error.message, /private|guest/); return true;
  });
});

test("an enquiry can create a Lead when Salesforce permits a duplicate warning", async () => {
  const result = await createSalesforceLead({ accessToken: "synthetic", draft }, (async (_url, init) => {
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init?.headers).get("sforce-duplicate-rule-header"),
      "allowSave=true; includeRecordDetails=false; runAsCurrentUser=true");
    assert.deepEqual(JSON.parse(String(init?.body)), draft.fields);
    return Response.json({ success: true, id: record.Id, errors: [] }, { status: 201 });
  }) as typeof fetch);
  assert.deepEqual(result, { leadId: record.Id });
});

test("Salesforce rejection diagnostics retain only allowlisted codes, never private messages", async () => {
  for (const [code, reason] of [["CANNOT_EXECUTE_FLOW_TRIGGER", "CANNOT_EXECUTE_FLOW_TRIGGER"],
    ["PRIVATE_GUEST_INFORMATION", undefined]] as const) {
    await assert.rejects(createSalesforceLead({ accessToken: "synthetic", draft }, (async () =>
      Response.json([{ errorCode: code, message: "private guest details", fields: ["private field"] }], { status: 400 })) as typeof fetch),
    (error: unknown) => {
      assert.ok(error instanceof ProviderRequestError);
      assert.equal(error.reason, reason);
      assert.doesNotMatch(JSON.stringify(error), /private|PRIVATE_GUEST_INFORMATION/);
      assert.equal(error.outcome, "rejected");
      assert.equal(error.retryable, false);
      return true;
    });
  }
});

test("a malformed create receipt or timeout stays unknown, and only a confirmed quota rejection can back off", async () => {
  for (const http of [
    (async () => Response.json({ success: true, id: "not-a-lead-id" }, { status: 201 })),
    (async () => Response.json({ success: true, id: "00Q000000000001AAA" }, { status: 200 })),
    (async () => new Response("private malformed response", { status: 201 })),
    (async () => { throw new Error("private provider details"); }),
  ] as typeof fetch[]) {
    await assert.rejects(createSalesforceLead({ accessToken: "synthetic", draft }, http),
      (error: unknown) => error instanceof ProviderRequestError && error.outcome === "unknown" && !error.retryable && !/private/.test(error.message));
  }
  await assert.rejects(createSalesforceLead({ accessToken: "synthetic", draft }, (async () =>
    new Response(null, { status: 429, headers: { "retry-after": "300" } })) as typeof fetch),
    (error: unknown) => error instanceof ProviderRequestError && error.outcome === "rejected" && error.retryAfterMs === 300000);
});
