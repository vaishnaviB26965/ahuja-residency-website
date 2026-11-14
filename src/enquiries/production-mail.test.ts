import assert from "node:assert/strict";
import test from "node:test";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { isProductionStaffMail } from "./production-mail.ts";
import { microsoftMailBrokerConnection } from "./microsoft-mail.ts";
import { enquiryConfiguration, LIVE_ENQUIRY_NOTICE_VERSION } from "./configuration.ts";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";
import { processEnquiryQueue } from "./worker.ts";
import type { DeliveryJournal } from "./delivery.ts";
import type { PostgresEnquiryJournal } from "./journal.ts";
import { enquiryPlanFingerprint } from "./delivery.ts";

const reference = "enq-production-mail-fixture";
const enquiry = { kind: "contact", fullName: "TEST Production", email: "test@example.invalid", phone: "0000000000", service: "hotels", query: "Synthetic" };
const context = { reference, submittedAt: new Date("2026-10-26T00:00:00.000Z"), noticeAcknowledgedAt: new Date("2026-10-26T00:00:00.000Z"),
  privacyNoticeVersion: LIVE_ENQUIRY_NOTICE_VERSION, pageUrl: "https://example.invalid/contact-us/", locale: "en" as const, campaign: {} };
const plan = buildEnquiryDeliveryPlan(enquiry, context, { sheets: { environment: "production" }, salesforce: null, guestMail: null, staffMail: { transport: "microsoft-production" } });
const mail = plan.find(t => t.provider === "mail")!;

test("production envelope preserves the approved staff policy and rejects altered routing or cross-environment sources", () => {
  assert.ok(isProductionStaffMail(mail, reference, plan));
  assert.equal(mail.provider, "mail");
  if (mail.provider !== "mail") throw new Error("Missing mail");
  assert.deepEqual(mail.payload.to, ["reservations@ahujaresidency.com"]);
  assert.deepEqual(mail.payload.cc, ["namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]);
  for (const change of [{ sender: "other@example.com" }, { to: ["akshaypatel.y@gmail.com"] }, { cc: ["sem@digitactix.com"] }, { replyTo: ["other@example.com"] }, { subject: "Wrong reference" }, { text: "Unmarked content" }]) {
    assert.equal(isProductionStaffMail({ ...mail, payload: { ...mail.payload, ...change } }, reference, plan), false);
  }
  assert.equal(isProductionStaffMail(mail, reference, [mail]), false);
  const legacyMail = { ...mail, payload: { ...mail.payload, subject: `New website enquiry — ${reference}` } };
  assert.ok(isProductionStaffMail(legacyMail, reference, [plan[0], legacyMail]));
  assert.equal(isProductionStaffMail({ ...legacyMail, payload: { ...legacyMail.payload, subject: "New website enquiry — enq-other-reference" } }, reference, plan), false);
  assert.throws(() => buildEnquiryDeliveryPlan(enquiry, context, { sheets: { environment: "preview" }, salesforce: null, guestMail: null, staffMail: { transport: "microsoft-production" } }));
});

const production = { VERCEL: "1", VERCEL_ENV: "production", VERCEL_PROJECT_ID: GOOGLE_SHEETS_PROJECT.vercelProjectId,
  ENQUIRY_WORKER_DATABASE_URL: "postgresql://ahuja_enquiry_worker_prod:fixture@db.oeomkitthcqjrhywpiay.supabase.co/ahuja_enquiries_prod?sslmode=verify-full",
  ENQUIRY_STAFF_MAIL_MODE: "microsoft-production", ENQUIRY_NOTICE_VERSION: LIVE_ENQUIRY_NOTICE_VERSION, ENQUIRY_RETENTION_DAYS: "7" };

test("production email preparation cannot enable submission or dispatch", () => {
  assert.equal(enquiryConfiguration("accept", production), undefined);
  assert.equal(enquiryConfiguration("dispatch", production), undefined);
  assert.equal(enquiryConfiguration("dispatch", { ...production, ENQUIRY_DISPATCH_ENABLED: "sheets-only" })?.staffMail, "microsoft-production");
});

test("production broker needs an explicit Production selection and the matching worker identity", () => {
  const value = production.ENQUIRY_WORKER_DATABASE_URL;
  assert.throws(() => microsoftMailBrokerConnection(value));
  assert.equal(new URL(microsoftMailBrokerConnection(value, undefined, "production").connectionString).pathname, "/postgres");
  for (const bad of [value.replace("worker_prod", "accept_prod"), value.replace("enquiries_prod", "enquiries_test"), value.replace("verify-full", "require")]) {
    assert.throws(() => microsoftMailBrokerConnection(bad, undefined, "production"));
  }
});

test("worker rejects a Production mail task unless its explicit mode is selected, before any claim or token", async () => {
  let touched = false;
  const journal: DeliveryJournal = { async verifyPlan() { touched = true; }, async claim() { touched = true; return "claimed"; }, async record() {} };
  const store = { async processBatch(run) { await run({ reference, plan }, journal); return { processed: 1 }; }, async recordWorkerHeartbeat() {},
    async health() { return { pending: 0, unknown: 0, interrupted: 0, rejected: 0, maintenance: 0, overdue: 0, heldStaffMail: 0, overdueHeldStaffMail: 0, heartbeatAgeSeconds: 0 }; } } satisfies Pick<PostgresEnquiryJournal, "processBatch" | "recordWorkerHeartbeat" | "health">;
  await assert.rejects(processEnquiryQueue(store, "production", { reference, acquireToken: async () => "fixture", acquireMicrosoftToken: async () => { touched = true; return "fixture"; } }));
  assert.equal(touched, false);
});

for (const legacy of [false, true]) test(`Production worker delivers the ${legacy ? "legacy" : "readable"} saved subject once without rewriting the plan`, async () => {
  const savedPlan = legacy ? plan.map(task => task.provider === "mail"
    ? { ...task, payload: { ...task.payload, subject: `New website enquiry — ${reference}` } } : task) : plan;
  const savedFingerprint = enquiryPlanFingerprint(savedPlan);
  const sheet = savedPlan.find(t => t.provider === "sheets")!;
  if (sheet.provider !== "sheets") throw new Error("Missing sheet");
  let activePlan = savedPlan;
  let sends = 0; let mailTokens = 0;
  const states = new Set<string>();
  const journal: DeliveryJournal = {
    async verifyPlan(_ref, fingerprint) { assert.equal(fingerprint, savedFingerprint); },
    async claim(_ref, id) { return states.has(id) ? "accepted" : "claimed"; },
    async record(_ref, id, result) { assert.equal(result.state, "accepted"); states.add(id); }, async recordMaintenance() {},
  };
  const store = { async processBatch(run) { await run({ reference, plan: activePlan }, journal); return { processed: 1 }; },
    async recordWorkerHeartbeat() {}, async health() { return { pending: 0, unknown: 0, interrupted: 0, rejected: 0, maintenance: 0, overdue: 0, heldStaffMail: 0, overdueHeldStaffMail: 0, heartbeatAgeSeconds: 0 }; } } satisfies Pick<PostgresEnquiryJournal, "processBatch" | "recordWorkerHeartbeat" | "health">;
  const options = { reference, productionMail: true, acquireToken: async () => "fixture", acquireMicrosoftToken: async () => { mailTokens++; return "fixture-mail"; },
    http: (async (url, init) => {
      const href = String(url);
      if (href.includes("graph.microsoft.com")) {
        sends++;
        const body = JSON.parse(String(init?.body));
        const savedMail = activePlan.find(task => task.provider === "mail")!;
        if (savedMail.provider !== "mail") throw new Error("Missing mail");
        assert.equal(body.message.subject, savedMail.payload.subject);
        assert.ok(body.message.body.content.startsWith(`Reference: ${reference}\n`));
        assert.deepEqual(body.message.toRecipients, [{ emailAddress: { address: "reservations@ahujaresidency.com" } }]);
        assert.deepEqual(body.message.ccRecipients.map((r: { emailAddress: { address: string } }) => r.emailAddress.address), ["namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]);
        return new Response(null, { status: 202 });
      }
      if (href.includes(":append")) return Response.json({ updates: { updatedRows: 1, updatedRange: "'Contact Us Enquiries'!A2:AF2" } });
      if (href.includes("/values/")) return Response.json({ values: [[reference]] });
      return Response.json({ spreadsheetId: sheet.payload.spreadsheetId, sheets: [{ properties: { sheetId: sheet.payload.sheetId, title: sheet.payload.title },
        data: [{ rowData: [{ values: sheet.payload.headers.map(stringValue => ({ userEnteredValue: { stringValue } })) }] }],
        tables: [{ tableId: sheet.payload.tableId, range: { sheetId: sheet.payload.sheetId, endRowIndex: 2, endColumnIndex: sheet.payload.headers.length } }],
      }] });
    }) as typeof fetch };
  assert.equal((await processEnquiryQueue(store, "production", options)).ready, true);
  await processEnquiryQueue(store, "production", options);
  assert.equal(sends, 1);
  assert.equal(enquiryPlanFingerprint(activePlan), savedFingerprint);
  const before = mailTokens;
  for (const task of [{ ...mail, id: "guest-email" as const }, { ...mail, provider: "salesforce" as const }]) {
    activePlan = [sheet, task] as typeof plan;
    await assert.rejects(processEnquiryQueue(store, "production", options), /approved environment/);
  }
  assert.equal(mailTokens, before);
});
