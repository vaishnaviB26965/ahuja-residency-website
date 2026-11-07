import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { enquiryFields } from "./client-fields.ts";
import { acceptEnquiryRequest, type SubmissionDependencies } from "./submission.ts";
import { EnquiryConflict } from "./journal.ts";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { guestAcknowledgement } from "./guest-acknowledgement.ts";
import { validateEnquiry, type EnquiryKind } from "./enquiry.ts";
import { isProductionStaffMail } from "./production-mail.ts";

const base = { fullName: "TEST 山田 太郎", email: "test@example.invalid", phone: "00123456789", website: "" };
const note = '=SUM(1,2)\n日本語のお問い合わせ';
const staffSubjects: Record<EnquiryKind, string> = {
  hotel: "Ahuja Residences — Hotel enquiry",
  apartment: "Ahuja Residences — Serviced Apartment enquiry",
  contact: "Ahuja Residences — General enquiry",
  "managed-housing": "Ahuja Residences — Managed Housing enquiry",
  partner: "Ahuja Residences — Partnership enquiry",
  restaurant: "Ahuja Residences — Restaurant enquiry",
  banquet: "Ahuja Residences — Banquet enquiry",
  "banquets-landing": "Ahuja Residences — Banquet proposal enquiry",
};
const cases: { kind: EnquiryKind; path: string; version?: "company-housing-v1"; fields: Record<string, string>;
  expected: (string | number)[]; replyTo: string[]; ui: boolean }[] = [
  { kind: "hotel", path: "/hotels/synthetic-hotel/", fields: { checkIn: "2026-11-01", checkOut: "2026-11-03", adults: "2", children: "0", message: note },
    expected: ["2026-11-01", "2026-11-03", 2, 0, note], replyTo: ["reservations@ahujaresidency.com"], ui: true },
  { kind: "apartment", path: "/service-apartments/synthetic-apartment/", fields: { moveIn: "2026-11-01", duration: "12-plus-months", message: note },
    expected: ["2026-11-01", "12-plus-months", note], replyTo: ["sandeep@ahujaresidency.com", "namrata.bhujel@ahujaresidency.com"], ui: true },
  { kind: "contact", path: "/contact-us/", fields: { queryType: "others", query: note },
    expected: ["others", note], replyTo: ["reservations@ahujaresidency.com"], ui: true },
  { kind: "managed-housing", path: "/managed-housing/", fields: { service: "suites", message: note },
    expected: ["suites", "", "", "", "", "", "", "", note], replyTo: ["sandeep@ahujaresidency.com", "namrata.bhujel@ahujaresidency.com"], ui: true },
  { kind: "managed-housing", version: "company-housing-v1", path: "/managed-housing/", fields: { "full-name": base.fullName, "email-id": base.email,
    phone: "", company: "TEST Company", city: "other", area: "", start: "2026-11-01", duration: "undecided", residents: "12", units: "6", message: "" },
    expected: ["", "TEST Company", "other", "", "2026-11-01", "undecided", 12, 6, ""], replyTo: ["sandeep@ahujaresidency.com", "namrata.bhujel@ahujaresidency.com"], ui: true },
  { kind: "partner", path: "/partner-with-us/", fields: { service: "apartment", message: note },
    expected: ["apartment", note], replyTo: ["medha.tiwari@ahujaresidency.com"], ui: true },
  { kind: "restaurant", path: "/asagao/", fields: { venueKey: "klj-asagao", bookingDate: "2026-11-01", query: note },
    expected: ["2026-11-01", note], replyTo: ["jai.nautiyal@ahujaresidency.com"], ui: true },
  { kind: "banquet", path: "/banquets/", fields: { venueKey: "klj-oasis-banquet", location: "TEST Hall", attendees: "20", eventDate: "2026-11-01", eventType: "Meeting", details: note },
    expected: ["TEST Hall", 20, "2026-11-01", "Meeting", note], replyTo: ["jai.nautiyal@ahujaresidency.com"], ui: true },
  { kind: "banquets-landing", path: "/synthetic-campaign/", fields: { location: "TEST Hall", eventDate: "2026-11-01", eventType: "Meeting", details: note },
    expected: ["TEST Hall", "2026-11-01", "Meeting", note], replyTo: ["jai.nautiyal@ahujaresidency.com"], ui: false },
];

for (const fixture of cases) {
  const input = enquiryFields(fixture.kind, { ...base, ...fixture.fields }, fixture.version);
  const parsed = validateEnquiry(input);
  if (!parsed.ok) throw new Error(`Invalid synthetic fixture: ${fixture.kind}`);
  for (const locale of ["en", "ja"] as const) {
    const name = `${fixture.kind}/${fixture.version ?? "legacy"}/${locale}`;
    test(`${name}: staff subject identifies the form and keeps the exact reference in the body`, (t) => {
      t.mock.method(globalThis, "fetch", () => { throw new Error("No provider calls are permitted"); });
      const reference = `enq-${randomUUID()}`;
      const plan = buildEnquiryDeliveryPlan(input, { reference, locale, submittedAt: new Date(), campaign: {},
        pageUrl: `https://example.invalid${fixture.path}` },
      { sheets: { environment: "production" }, salesforce: { environment: "production" }, guestMail: null,
        staffMail: { transport: "microsoft-production" } });
      const task = plan.find(task => task.provider === "mail");
      assert.ok(task && task.provider === "mail");
      assert.equal(task.payload.subject, staffSubjects[fixture.kind]);
      assert.ok(task.payload.text.startsWith(`Reference: ${reference}\n`));
      assert.deepEqual(task.payload.to, fixture.replyTo);
      assert.ok(isProductionStaffMail(task, reference, plan));
      const otherSubject = fixture.kind === "hotel" ? staffSubjects.partner : staffSubjects.hotel;
      assert.equal(isProductionStaffMail({ ...task, payload: { ...task.payload, subject: otherSubject } }, reference, plan), false);
    });
    test(`${name}: offline guest copy has one guest recipient, reference and operational replies`, (t) => {
      t.mock.method(globalThis, "fetch", () => { throw new Error("Network is forbidden in copy preparation"); });
      const reference = `enq-${randomUUID()}`;
      const [task] = buildEnquiryDeliveryPlan(input, { reference, locale, submittedAt: new Date(), campaign: {},
        pageUrl: `https://example.invalid${fixture.path}` },
      { sheets: null, salesforce: null, staffMail: null, guestMail: { sender: "reservations@ahujaresidency.com" } });
      assert.equal(task.provider, "mail");
      if (task.provider !== "mail") return;
      assert.deepEqual(task.payload.to, [base.email]);
      assert.deepEqual(task.payload.cc, []);
      assert.deepEqual(task.payload.replyTo, fixture.replyTo);
      assert.ok(task.payload.subject.includes(reference));
      assert.ok(task.payload.text.includes(reference));
      assert.ok(task.payload.text.includes(base.fullName));
      assert.ok(task.payload.text.includes(locale === "ja" ? "ご予約、空室状況、料金を確定するものではありません" : "does not confirm a booking, availability or pricing"));
      assert.ok(!task.payload.text.includes("SUM("), "Do not echo the guest's private request into email");
      assert.ok(!task.payload.subject.includes("shortly") && !task.payload.text.includes("shortly"));
    });
    if (!fixture.ui) continue;
    test(`${name}: UI names → validation → isolated acceptance → one exact TEST row plan`, async (t) => {
      t.mock.method(globalThis, "fetch", () => { throw new Error("No provider calls are permitted"); });
      const saved = new Map<string, Parameters<SubmissionDependencies["journal"]["accept"]>[0]>();
      const scheduled: string[] = [];
      const path = `${locale === "ja" ? "/ja" : ""}${fixture.path}`;
      const body = { enquiry: input, path, locale, venueKey: fixture.fields.venueKey, noticeAcknowledged: true, noticeVersion: "synthetic-only" };
      const key = randomUUID();
      const request = (value: unknown) => new Request("http://localhost:3078/api/enquiries/", { method: "POST",
        headers: { Origin: "http://localhost:3078", "Content-Type": "application/json", "Idempotency-Key": key }, body: JSON.stringify(value) });
      const deps: SubmissionDependencies = {
        syntheticOnly: true, noticeVersion: "synthetic-only", retentionDays: 1,
        routing: { sheets: { environment: "development" }, salesforce: null, staffMail: null, guestMail: null },
        async resolveContext(enquiry, candidate, language) {
          if (candidate !== path || language !== locale || enquiry.kind !== fixture.kind) return undefined;
          return { pageUrl: `https://example.invalid${path}`, ...(fixture.kind === "hotel" || fixture.kind === "apartment"
            ? { propertyId: "synthetic-property", propertyName: "TEST Property" } : {}) };
        },
        journal: { async accept(value) {
          const old = saved.get(value.key);
          if (old && old.payloadHash !== value.payloadHash) throw new EnquiryConflict();
          if (!old) saved.set(value.key, value);
          return { reference: (old ?? value).reference, plan: (old ?? value).plan };
        } },
        scheduleDelivery(reference) { scheduled.push(reference); },
      };
      for (const invalid of [{ ...body, noticeAcknowledged: false }, { ...body, path: "/unpublished/" },
        { ...body, enquiry: { ...input, website: "spam" } }, { ...body, enquiry: { ...input, email: "real@example.com" } }]) {
        assert.equal((await acceptEnquiryRequest(request(invalid), deps)).status, 422);
      }
      assert.equal(saved.size, 0);
      const responses = await Promise.all([acceptEnquiryRequest(request(body), deps), acceptEnquiryRequest(request(body), deps)]);
      assert.ok(responses.every(response => response.status === 202));
      const receipts = await Promise.all(responses.map(response => response.json()));
      assert.equal(receipts[0].reference, receipts[1].reference);
      assert.equal(saved.size, 1);
      const plan = [...saved.values()][0].plan;
      assert.equal(plan.length, 1);
      assert.equal(plan[0].provider, "sheets");
      if (plan[0].provider !== "sheets") return;
      assert.deepEqual(plan[0].payload.values.slice(22, 22 + fixture.expected.length), fixture.expected);
      assert.deepEqual(plan[0].payload.values.slice(8, 13), [`https://example.invalid${path}`, locale, base.fullName, base.email, fixture.version ? "" : base.phone]);
      assert.ok(scheduled.every(reference => reference === receipts[0].reference));
      assert.equal((await acceptEnquiryRequest(request({ ...body, enquiry: { ...input, fullName: "TEST Changed" } }), deps)).status, 409);
    });
  }
}

test("guest copy rejects invalid references and unsupported locales before preparing an envelope", () => {
  const parsed = validateEnquiry(enquiryFields("contact", { ...base, queryType: "hotels", query: "" }));
  if (!parsed.ok) throw new Error("Invalid fixture");
  assert.throws(() => guestAcknowledgement(parsed.value, { reference: "bad\r\nBcc: injected", locale: "en" }));
  assert.throws(() => guestAcknowledgement(parsed.value, { reference: "enq-synthetic-test", locale: "fr" as "en" }));
});
