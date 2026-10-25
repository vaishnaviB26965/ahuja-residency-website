import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { getTrackerDestination } from "./tracker-destinations.ts";
import { TRACKER_FORMS, getTrackerHeaders, getTrackerStaffColumnIndex } from "./tracker-schema.ts";
import { buildEnquiryDeliveryPlan, type DeliveryContext, type DeliveryTask } from "./delivery-plan.ts";
import { deliverEnquiry, type DeliveryJournal, type DeliveryOutcome } from "./delivery.ts";
import { findGoogleTrackerReference, verifyGoogleTracker } from "./google-tracker.ts";
import { GOOGLE_SHEETS_PROJECT, googleSheetsCredentialOptions, getSheetsEnvironment } from "./google-identity.ts";
import { sheetColumn } from "./tracker-rows.ts";
import type { Enquiry } from "./enquiry.ts";

const person = { fullName: "=SYNTHETIC", email: "test@example.invalid", phone: "00123456789" };
const context: DeliveryContext = {
  reference: "test-reference-123", submittedAt: new Date("2026-10-17T12:00:00Z"),
  noticeAcknowledgedAt: new Date("2026-10-17T12:00:00Z"), privacyNoticeVersion: "test-2026-10",
  pageUrl: "https://example.invalid/contact-us/", locale: "en", campaign: { utm_source: "test" },
};
const forms: Enquiry[] = [
  { ...person, kind: "hotel", checkIn: "2026-11-01", checkOut: "2026-11-02", adults: 2, children: 0, message: "Synthetic" },
  { ...person, kind: "apartment", checkIn: "2026-11-01", duration: "3-month", message: "Synthetic" },
  { ...person, kind: "contact", service: "hotels", query: "Synthetic" },
  { ...person, kind: "managed-housing", service: "hotel", message: "Synthetic" },
  { ...person, kind: "partner", service: "apartment", message: "Synthetic" },
  { ...person, kind: "restaurant", bookingDate: "2026-11-01", query: "Synthetic" },
  { ...person, kind: "banquet", location: "Synthetic", attendees: 20, eventDate: "2026-11-01", eventType: "Synthetic", details: "Synthetic" },
  { ...person, kind: "banquets-landing", location: "Synthetic", eventDate: "2026-11-01", eventType: "Synthetic", details: "Synthetic" },
];

test("all eight new tracker rows match their provisioned headers and preserve text", async () => {
  const manifest = JSON.parse(await readFile(new URL("../../research/lead-tracker-provisioning-2026-10-17.json", import.meta.url), "utf8"));
  for (const enquiry of forms) {
    for (const environment of ["production", "preview", "development"] as const) {
      const target = getTrackerDestination(environment, enquiry.kind);
      const file = manifest.files.find((file: { spreadsheetId: string }) => file.spreadsheetId === target.spreadsheetId);
      const sheet = file.sheets.find((sheet: { kind: string }) => sheet.kind === enquiry.kind);
      assert.equal(target.sheetId, sheet.sheetId);
      assert.equal(target.tableId, sheet.tables[0].tableId);
      const [task] = buildEnquiryDeliveryPlan(enquiry, context, { sheets: { environment }, salesforce: null, staffMail: null, guestMail: null });
      assert.equal(task.provider, "sheets");
      if (task.provider !== "sheets") continue;
      assert.equal(task.payload.values.length, getTrackerHeaders(enquiry.kind).length);
      assert.equal(task.payload.values[10], "=SYNTHETIC");
      assert.equal(task.payload.values[12], "00123456789");
      assert.deepEqual(task.payload.values.slice(getTrackerStaffColumnIndex(enquiry.kind)), ["", "New", "", "", "", "", "", ""]);
      assert.match(task.payload.range, new RegExp(`:${sheetColumn(sheet.totalColumns)}$`));
    }
  }
  assert.equal(forms.length, Object.keys(TRACKER_FORMS).length);
  assert.equal(sheetColumn(26), "Z");
  assert.equal(sheetColumn(39), "AM");
});

test("federation requests only Sheets scope and refuses another project or environment", async () => {
  assert.throws(() => getSheetsEnvironment(undefined), /explicitly selected/);
  const project = GOOGLE_SHEETS_PROJECT;
  const claims: Record<string, string> = {
    iss: `https://oidc.vercel.com/${project.vercelTeam}`,
    aud: `https://iam.googleapis.com/projects/${project.number}/locations/global/workloadIdentityPools/${project.pool}/providers/${project.provider}`,
    owner_id: project.vercelTeamId, project_id: project.vercelProjectId, environment: "development",
    sub: `owner:${project.vercelTeam}:project:${project.vercelProject}:environment:development`,
  };
  let selectedOptions: unknown;
  const supplier = async (options: unknown) => {
    selectedOptions = options;
    return `header.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.signature`;
  };
  const config = googleSheetsCredentialOptions("development", supplier);
  assert.deepEqual(config.scopes, ["https://www.googleapis.com/auth/spreadsheets"]);
  assert.match(config.audience, /^\/\/iam\.googleapis\.com\/projects\//);
  assert.match(config.service_account_impersonation_url!, /ahuja-sheets-test@/);
  assert.match(googleSheetsCredentialOptions("production", supplier).service_account_impersonation_url!, /ahuja-sheets-prod@/);
  const supplierContext = { audience: config.audience, subjectTokenType: config.subject_token_type, transporter: {} as never };
  await config.subject_token_supplier!.getSubjectToken(supplierContext);
  assert.deepEqual(selectedOptions, { audience: `https:${config.audience}`, team: project.vercelTeamId, project: project.vercelProjectId });
  claims.environment = "production";
  await assert.rejects(config.subject_token_supplier!.getSubjectToken(supplierContext), /does not match/);
  claims.environment = "development";
  claims.project_id = "another-project";
  await assert.rejects(config.subject_token_supplier!.getSubjectToken(supplierContext), /does not match/);
});

function fixture() {
  const [task] = buildEnquiryDeliveryPlan(forms[2], context, { sheets: { environment: "preview" }, salesforce: null, staffMail: null, guestMail: null });
  assert.equal(task.provider, "sheets");
  return task as Extract<DeliveryTask, { provider: "sheets" }>;
}

function trackerHttp(options: { changedHeader?: boolean; failRead?: boolean; failMaintenance?: boolean; duplicate?: boolean } = {}) {
  const target = fixture().payload;
  const writes: { url: string; body: unknown }[] = [];
  let coverage = 2;
  const http = (async (url, init) => {
    const href = String(url);
    if (init?.method === "POST") {
      writes.push({ url: href, body: JSON.parse(String(init.body)) });
      if (href.includes(":batchUpdate")) {
        if (options.failMaintenance) return new Response(null, { status: 503 });
        coverage = 3;
        return Response.json({ replies: [{}] });
      }
      return Response.json({ updates: { updatedRows: 1, updatedRange: "'Contact Us Enquiries'!A3:AF3" } });
    }
    if (options.failRead) throw new Error("sensitive auth details");
    if (href.includes("/values/")) return Response.json({ values: [[context.reference], [options.duplicate ? context.reference : "other-reference"]] });
    return Response.json({ spreadsheetId: target.spreadsheetId, sheets: [{
      properties: { sheetId: target.sheetId, title: target.title },
      tables: [{ tableId: target.tableId, range: { sheetId: target.sheetId, endRowIndex: coverage, endColumnIndex: target.headers.length } }],
      data: [{ rowData: [{ values: target.headers.map((value, i) => ({ userEnteredValue: { stringValue: options.changedHeader && i === 0 ? "Changed" : value } })) }] }],
    }] });
  }) as typeof fetch;
  return { http, writes };
}

test("schema drift and unavailable reads prevent writes; reconciliation exposes duplicate references", async () => {
  const target = fixture().payload;
  for (const options of [{ changedHeader: true }, { failRead: true }]) {
    const { http, writes } = trackerHttp(options);
    await assert.rejects(verifyGoogleTracker(target, "token", http));
    assert.equal(writes.length, 0);
  }
  const { http } = trackerHttp({ duplicate: true });
  assert.deepEqual(await findGoogleTrackerReference(target, context.reference, "token", http), [2, 3]);
  await assert.rejects(verifyGoogleTracker({ ...target, spreadsheetId: "unapproved" }, "token", http), /Unrecognized/);
  for (const sheets of [null, {}, [null], [{ properties: { sheetId: target.sheetId }, tables: {}, data: [{ rowData: [{ values: {} }] }] }]]) {
    await assert.rejects(verifyGoogleTracker(target, "token", async () => Response.json({ sheets })), /layout differs/);
  }
});

test("table maintenance recovers independently without repeating an accepted lead", async () => {
  let saved: DeliveryOutcome | undefined;
  const journal: DeliveryJournal = {
    async verifyPlan() {},
    async claim() { return saved?.state === "accepted" ? "accepted" : "claimed"; },
    async record(_reference, _id, outcome) { saved = outcome; },
  };
  const first = trackerHttp({ failMaintenance: true });
  const plan = [fixture()];
  const result = await deliverEnquiry(context.reference, plan, journal, { sheets: "token" }, first.http);
  assert.equal(result.complete, false);
  assert.equal(saved?.state, "accepted");
  assert.equal(result.results[0].maintenancePending, true);
  assert.equal(first.writes.filter((call) => call.url.includes(":append")).length, 1);
  const second = trackerHttp();
  assert.equal((await deliverEnquiry(context.reference, plan, journal, { sheets: "token" }, second.http)).complete, true);
  assert.equal(second.writes.filter((call) => call.url.includes(":append")).length, 0);
  assert.equal(second.writes.filter((call) => call.url.includes(":batchUpdate")).length, 1);
});
