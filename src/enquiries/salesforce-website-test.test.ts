import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";
import { salesforceWebsiteTestConfiguration, SALESFORCE_WEBSITE_TEST } from "./salesforce-website-test.ts";
import { acceptEnquiryRequest, type SubmissionDependencies } from "./submission.ts";
import { EnquiryConflict } from "./journal.ts";
import { processEnquiryQueue } from "./worker.ts";
import { getTrackerDestination } from "./tracker-destinations.ts";
import type { DeliveryJournal, DeliveryOutcome } from "./delivery.ts";

const scope = { key: randomUUID(), reference: "", expiresAt: Date.now() + 30 * 60_000 };
scope.reference = `enq-${scope.key}`;
const enquiry = { kind: "contact", fullName: SALESFORCE_WEBSITE_TEST.fullName, email: SALESFORCE_WEBSITE_TEST.email,
  phone: "0000000000", service: "others", query: `${SALESFORCE_WEBSITE_TEST.marker}. Synthetic website test; no booking or follow-up.` };
const body = { enquiry, path: "/contact-us/", locale: "en", noticeVersion: "synthetic-test-only-v1", noticeAcknowledged: true };
function request(value: unknown = body) {
  return new Request("https://preview.example.invalid/api/enquiries/", { method: "POST", headers: {
    origin: "https://preview.example.invalid", "content-type": "application/json", "idempotency-key": randomUUID(),
  }, body: JSON.stringify(value) });
}

test("CRM rehearsal is restricted to one mail-free Preview and expires within an hour", () => {
  const now = Date.now();
  const env = { VERCEL: "1", VERCEL_ENV: "preview", VERCEL_PROJECT_ID: GOOGLE_SHEETS_PROJECT.vercelProjectId,
    ENQUIRY_SALESFORCE_TEST_ID: scope.key, ENQUIRY_SALESFORCE_TEST_UNTIL: new Date(now + 30 * 60_000).toISOString() };
  assert.equal(salesforceWebsiteTestConfiguration(env, now)?.reference, scope.reference);
  assert.equal(salesforceWebsiteTestConfiguration({}, now), undefined);
  for (const override of [{ VERCEL: "" }, { VERCEL_ENV: "production" }, { VERCEL_ENV: "development" },
    { VERCEL_PROJECT_ID: "other" }, { ENQUIRY_STAFF_MAIL_MODE: "microsoft-staging" }, { ENQUIRY_SALESFORCE_TEST_ID: "bad" },
    { ENQUIRY_SALESFORCE_TEST_UNTIL: "" }, { ENQUIRY_SALESFORCE_TEST_UNTIL: new Date(now - 1).toISOString() },
    { ENQUIRY_SALESFORCE_TEST_UNTIL: new Date(now + 61 * 60_000).toISOString() }]) {
    assert.throws(() => salesforceWebsiteTestConfiguration({ ...env, ...override }, now));
  }
});

function fixture() {
  let saved: Parameters<SubmissionDependencies["journal"]["accept"]>[0] | undefined;
  const states = new Map<string, DeliveryOutcome | "in_flight">();
  const receipts = new Map<string, string>();
  const journal: DeliveryJournal = {
    async verifyPlan(reference) { assert.equal(reference, saved?.reference); },
    async claim(_reference, id) {
      const prior = states.get(id);
      if (prior) return typeof prior === "object" && prior.state === "accepted" ? "accepted" : "blocked";
      states.set(id, "in_flight"); return "claimed";
    },
    async record(_reference, id, outcome) { states.set(id, outcome); if (outcome.state === "accepted") receipts.set(id, outcome.receipt); },
    async recordMaintenance() {},
  };
  const deps: SubmissionDependencies = {
    journal: { async accept(input) {
      if (saved && saved.payloadHash !== input.payloadHash) throw new EnquiryConflict();
      saved ??= input;
      return { reference: saved.reference, plan: saved.plan };
    } },
    routing: { sheets: { environment: "preview" }, salesforce: { environment: "preview" }, staffMail: null, guestMail: null },
    syntheticOnly: true, retentionDays: 1, noticeVersion: body.noticeVersion, salesforceTest: scope,
    scheduleDelivery(reference) { assert.equal(reference, scope.reference); },
    async resolveContext() { return { pageUrl: "https://ahujaresidences.com/contact-us/" }; },
  };
  const store = {
    async processBatch(run: (accepted: { reference: string; plan: NonNullable<typeof saved>["plan"] }, journal: DeliveryJournal) => Promise<void>, reference?: string) {
      assert.equal(reference, scope.reference);
      if (!saved || saved.plan.every(task => states.has(task.id))) return { processed: 0 };
      await run(saved, journal); return { processed: 1 };
    },
    async recordWorkerHeartbeat() { assert.fail("A one-enquiry test must not refresh normal recovery health"); },
    async health() { return { pending: 0, unknown: 0, interrupted: 0, rejected: 0, maintenance: 0, overdue: 0, heldStaffMail: 0, overdueHeldStaffMail: 0, heartbeatAgeSeconds: 0 }; },
  };
  return { deps, store, receipts, saved: () => saved };
}

test("website request saves one fixed enquiry across client keys and rejects changed/unapproved details", async () => {
  const f = fixture();
  for (const attempt of [1, 2]) {
    const response = await acceptEnquiryRequest(request(), f.deps);
    assert.equal(response.status, 202, `Client attempt ${attempt}`); assert.equal((await response.json()).reference, scope.reference);
  }
  assert.equal(f.saved()?.key, scope.key);
  assert.deepEqual(f.saved()?.plan.map(task => task.provider), ["sheets", "salesforce"]);
  assert.equal((await acceptEnquiryRequest(request({ ...body, enquiry: { ...enquiry, query: `${enquiry.query} changed` } }), f.deps)).status, 409);
  for (const override of [{ fullName: "TEST Other" }, { email: "other@example.invalid" }, { service: "hotels" }, { query: "Not approved" }]) {
    assert.equal((await acceptEnquiryRequest(request({ ...body, enquiry: { ...enquiry, ...override } }), f.deps)).status, 422);
  }
  assert.equal((await acceptEnquiryRequest(request(), { ...f.deps, salesforceTest: { ...scope, expiresAt: 0 } })).status, 422);
  assert.equal((await acceptEnquiryRequest(request({ ...body, attributionConsent: true }), f.deps)).status, 422);
});

test("the website worker reaches real transports once, preserves native duplicate rules and cannot send app mail", async () => {
  for (const uncertain of [false, true]) {
    const f = fixture(); await acceptEnquiryRequest(request(), f.deps);
    let crmPosts = 0; let sheetPosts = 0;
    const target = getTrackerDestination("preview", "contact");
    const http = (async (url, init) => {
      const href = String(url);
      if (href.includes("salesforce.com")) {
        crmPosts++; assert.equal(init?.method, "POST");
        assert.equal(new Headers(init?.headers).get("Sforce-Duplicate-Rule-Header"), "allowSave=true; includeRecordDetails=false; runAsCurrentUser=true");
        const draft = JSON.parse(String(init?.body));
        assert.match(draft.Description, /TEST ENQUIRY — NO ACTION REQUIRED/);
        assert.ok(draft.Description.includes(scope.reference));
        if (uncertain) throw new Error("Unknown provider result");
        return Response.json({ success: true, id: "00Q000000000001AAA" }, { status: 201 });
      }
      assert.ok(href.includes("sheets.googleapis.com"), "No mail or foreign provider request");
      if (!init?.method || init.method === "GET") {
        if (href.includes("/values/")) return Response.json({ values: [[scope.reference]] });
        return Response.json({ spreadsheetId: target.spreadsheetId, sheets: [{
          properties: { sheetId: target.sheetId, title: target.title },
          tables: [{ tableId: target.tableId, range: { sheetId: target.sheetId, endRowIndex: 2, endColumnIndex: target.headers.length } }],
          data: [{ rowData: [{ values: target.headers.map(stringValue => ({ userEnteredValue: { stringValue } })) }] }],
        }] });
      }
      sheetPosts++; return Response.json({ updates: { updatedRows: 1, updatedRange: "'Contact Us Enquiries'!A2:AF2" } });
    }) as typeof fetch;
    const options = { reference: scope.reference, salesforceTestReference: scope.reference,
      acquireSalesforceToken: async () => "synthetic-salesforce", acquireToken: async () => "synthetic-google", http };
    await processEnquiryQueue(f.store, "preview", options);
    await processEnquiryQueue(f.store, "preview", options);
    assert.equal(crmPosts, 1); assert.equal(sheetPosts, 1);
    assert.equal(f.receipts.get("salesforce-lead"), uncertain ? undefined : "00Q000000000001AAA");
    await assert.rejects(processEnquiryQueue(f.store, "production", options), /one Preview reference/);
    await assert.rejects(processEnquiryQueue(f.store, "preview", { ...options, reference: "enq-foreign-reference" }), /one Preview reference/);
    await assert.rejects(processEnquiryQueue(f.store, "preview", { ...options, acquireMicrosoftToken: async () => "not-allowed" }), /without application mail/);
  }
});
