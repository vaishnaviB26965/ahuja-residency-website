import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { acceptEnquiryRequest, type SubmissionDependencies } from "./submission.ts";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { isProductionSalesforceTask } from "./production-salesforce.ts";
import { enquiryConfiguration, LIVE_ENQUIRY_NOTICE_VERSION } from "./configuration.ts";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";
import { processEnquiryQueue } from "./worker.ts";
import type { DeliveryJournal, DeliveryOutcome } from "./delivery.ts";

const enquiry = { kind: "contact", fullName: "Synthetic acceptance fixture", email: "fixture@example.invalid",
  phone: "0000000000", service: "others", query: "Offline regression only" };
const routing = { sheets: { environment: "production" as const }, salesforce: { environment: "production" as const },
  staffMail: { transport: "microsoft-production" as const }, guestMail: null };
const context = { reference: "enq-production-contract", submittedAt: new Date("2026-10-28T12:00:00Z"),
  pageUrl: "https://ahujaresidences.com/contact-us/", locale: "en" as const, campaign: {} };
const plan = buildEnquiryDeliveryPlan(enquiry, context, routing);

test("Production CRM requires the approved environment, tracker and existing staff envelope", () => {
  const env = { VERCEL: "1", VERCEL_ENV: "production", VERCEL_PROJECT_ID: GOOGLE_SHEETS_PROJECT.vercelProjectId,
    ENQUIRY_SALESFORCE_ENABLED: "production", ENQUIRY_STAFF_MAIL_MODE: "microsoft-production",
    ENQUIRY_NOTICE_VERSION: LIVE_ENQUIRY_NOTICE_VERSION, ENQUIRY_RETENTION_DAYS: "7",
    ENQUIRY_ACCEPT_DATABASE_URL: "postgresql://fixture:fixture@db.example.invalid/fixture?sslmode=verify-full" };
  assert.equal(enquiryConfiguration("accept", env), undefined, "CRM preparation cannot enable acceptance");
  const active = { ...env, ENQUIRY_ACCEPT_ENABLED: "sheets-only" };
  assert.equal(enquiryConfiguration("accept", active)?.salesforceProduction, true);
  for (const override of [{ VERCEL: "" }, { VERCEL_ENV: "preview" }, { VERCEL_ENV: "development" },
    { VERCEL_PROJECT_ID: "other" }, { ENQUIRY_STAFF_MAIL_MODE: "" }, { ENQUIRY_SALESFORCE_ENABLED: "true" }]) {
    assert.throws(() => enquiryConfiguration("accept", { ...active, ...override }));
  }
  for (const override of [{ sheets: null }, { sheets: { environment: "preview" as const } }, { staffMail: null },
    { staffMail: { transport: "microsoft-staging" as const } }, { guestMail: { sender: "sender@example.invalid" } }]) {
    assert.throws(() => buildEnquiryDeliveryPlan(enquiry, context, { ...routing, ...override }), /notification policy/);
  }
  const crm = plan.find(t => t.provider === "salesforce")!;
  assert.equal(isProductionSalesforceTask(crm, context.reference, plan), true);
  const different = buildEnquiryDeliveryPlan({ ...enquiry, query: "Another valid enquiry" }, context, routing);
  assert.equal(isProductionSalesforceTask(different.find(t => t.provider === "salesforce")!, context.reference, plan), false);
  assert.equal(isProductionSalesforceTask(crm, "enq-other-reference", plan), false);
});

for (const uncertain of [false, true]) test(`normal submission → production plan → three providers without duplicate writes (uncertain CRM: ${uncertain})`, async () => {
  let saved: Parameters<SubmissionDependencies["journal"]["accept"]>[0] | undefined;
  const states = new Map<string, DeliveryOutcome | "in_flight">();
  const journal: DeliveryJournal = {
    async verifyPlan(reference) { assert.equal(reference, saved!.reference); },
    async claim(_reference, id) {
      const prior = states.get(id);
      if (prior) return typeof prior === "object" && prior.state === "accepted" ? "accepted" : "blocked";
      states.set(id, "in_flight"); return "claimed";
    },
    async record(_reference, id, outcome) { states.set(id, outcome); }, async recordMaintenance() {},
  };
  const deps: SubmissionDependencies = { routing, syntheticOnly: false, retentionDays: 7, noticeVersion: LIVE_ENQUIRY_NOTICE_VERSION,
    journal: { async accept(input) { saved ??= input; return { reference: saved.reference, plan: saved.plan }; } },
    async resolveContext() { return { pageUrl: context.pageUrl }; }, scheduleDelivery() {} };
  const key = randomUUID();
  const request = () => new Request("https://site.example.invalid/api/enquiries/", { method: "POST", headers: {
    origin: "https://site.example.invalid", "content-type": "application/json", "idempotency-key": key,
  }, body: JSON.stringify({ enquiry, path: "/contact-us/", locale: "en", noticeVersion: LIVE_ENQUIRY_NOTICE_VERSION }) });
  assert.equal((await acceptEnquiryRequest(request(), deps)).status, 202);
  assert.equal((await acceptEnquiryRequest(request(), deps)).status, 202);
  assert.deepEqual(saved!.plan.map(t => t.provider), ["sheets", "salesforce", "mail"]);
  const sheet = saved!.plan.find(t => t.provider === "sheets")!;
  if (sheet.provider !== "sheets") throw new Error("Missing source row");
  const posts = { sheet: 0, crm: 0, mail: 0 };
  let touched = false;
  const store = { async processBatch(run: (accepted: NonNullable<typeof saved>, journal: DeliveryJournal) => Promise<void>) {
    await run(saved!, journal); return { processed: 1 }; }, async recordWorkerHeartbeat() {},
    async health() { return { pending: 0, unknown: uncertain ? 1 : 0, interrupted: 0, rejected: 0, maintenance: 0, overdue: 0, heldStaffMail: 0, overdueHeldStaffMail: 0, heartbeatAgeSeconds: 0 }; } };
  const options = { reference: saved!.reference, productionSalesforce: true, productionMail: true,
    acquireToken: async () => "fixture-google", acquireMicrosoftToken: async () => "fixture-mail",
    acquireSalesforceToken: async () => { touched = true; return "fixture-crm"; },
    http: (async (url, init) => {
      const href = String(url);
      if (href.includes("salesforce.com")) {
        posts.crm++; assert.equal(init?.method, "POST");
        assert.equal(new Headers(init?.headers).get("Sforce-Duplicate-Rule-Header"), "allowSave=true; includeRecordDetails=false; runAsCurrentUser=true");
        assert.ok(String(init?.body).includes(saved!.reference));
        assert.ok(!String(init?.body).includes("TEST ENQUIRY — NO ACTION REQUIRED"));
        if (uncertain) throw new Error("Unknown provider result");
        return Response.json({ success: true, id: "00Q000000000001AAA" }, { status: 201 });
      }
      if (href.includes("graph.microsoft.com")) {
        posts.mail++; const body = JSON.parse(String(init?.body));
        assert.deepEqual(body.message.toRecipients, [{ emailAddress: { address: "reservations@ahujaresidency.com" } }]);
        assert.deepEqual(body.message.ccRecipients.map((r: { emailAddress: { address: string } }) => r.emailAddress.address),
          ["namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]);
        return new Response(null, { status: 202 });
      }
      assert.ok(href.includes("sheets.googleapis.com"));
      if (href.includes(":append")) { posts.sheet++; return Response.json({ updates: { updatedRows: 1, updatedRange: "'Contact Us Enquiries'!A2:AF2" } }); }
      if (href.includes("/values/")) return Response.json({ values: [[saved!.reference]] });
      return Response.json({ spreadsheetId: sheet.payload.spreadsheetId, sheets: [{ properties: { sheetId: sheet.payload.sheetId, title: sheet.payload.title },
        data: [{ rowData: [{ values: sheet.payload.headers.map(stringValue => ({ userEnteredValue: { stringValue } })) }] }],
        tables: [{ tableId: sheet.payload.tableId, range: { sheetId: sheet.payload.sheetId, endRowIndex: 2, endColumnIndex: sheet.payload.headers.length } }],
      }] });
    }) as typeof fetch };
  await assert.rejects(processEnquiryQueue(store, "preview", options), /Production Salesforce/);
  assert.equal(touched, false);
  const wrong = buildEnquiryDeliveryPlan({ ...enquiry, query: "Other valid source" }, { ...context, reference: saved!.reference }, routing);
  const original = saved!.plan;
  saved!.plan = original.map(t => t.provider === "salesforce" ? wrong.find(task => task.provider === "salesforce")! : t);
  await assert.rejects(processEnquiryQueue(store, "production", options), /approved environment/);
  assert.equal(touched, false);
  saved!.plan = original;
  await processEnquiryQueue(store, "production", options);
  await processEnquiryQueue(store, "production", options);
  assert.deepEqual(posts, { sheet: 1, crm: 1, mail: 1 });
});
