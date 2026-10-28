import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { acceptEnquiryRequest, type SubmissionDependencies } from "./submission.ts";
import { enquiryFields } from "./client-fields.ts";
import { validateEnquiry } from "./enquiry.ts";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { EnquiryConflict } from "./journal.ts";

const contact = { kind: "contact", fullName: "TEST Website", email: "synthetic@example.invalid", phone: "00123456789", service: "hotels", query: "Synthetic only" };
const body = { enquiry: contact, noticeAcknowledged: true, noticeVersion: "synthetic-test-only", locale: "en", path: "/contact-us/" };
function request(value: unknown = body, options: { origin?: string; type?: string; key?: string } = {}) {
  return new Request("http://localhost:3000/api/enquiries/", { method: "POST",
    headers: { origin: options.origin ?? "http://localhost:3000", "content-type": options.type ?? "application/json", "idempotency-key": options.key ?? randomUUID() },
    body: JSON.stringify(value) });
}
function dependencies(accept: SubmissionDependencies["journal"]["accept"]): SubmissionDependencies {
  return { journal: { accept }, syntheticOnly: true, retentionDays: 1, noticeVersion: "synthetic-test-only",
    scheduleDelivery() {},
    routing: { sheets: { environment: "development" }, salesforce: null, staffMail: null, guestMail: null },
    async resolveContext(_enquiry, path) { return path === "/contact-us/" ? { pageUrl: "https://ahujaresidences.com/contact-us/" } : undefined; } };
}

test("acceptance returns a receipt only after durable save, with trusted context and consent-gated attribution", async () => {
  const captured: Parameters<SubmissionDependencies["journal"]["accept"]>[0][] = [];
  const deps = dependencies(async (input) => { captured.push(input); return { reference: input.reference, plan: input.plan }; });
  const response = await acceptEnquiryRequest(request({ ...body, campaign: { utm_source: "campaign" } }), deps);
  assert.equal(response.status, 202);
  assert.match((await response.json()).reference, /^enq-/);
  const task = captured[0].plan[0];
  assert.equal(task.provider, "sheets");
  if (task.provider !== "sheets") return;
  assert.equal(task.payload.values[8], "https://ahujaresidences.com/contact-us/");
  assert.equal(task.payload.values[13], "");
  await acceptEnquiryRequest(request({ ...body, campaign: { utm_source: "campaign", arbitrary: "drop" }, attributionConsent: true }), deps);
  const consented = captured[1].plan[0];
  if (consented.provider === "sheets") assert.equal(consented.payload.values[13], "campaign");
});

test("immediate delivery starts only after durable acceptance, using the saved reference", async () => {
  const reference = `enq-${randomUUID()}`;
  let committed = false;
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  const scheduled: string[] = [];
  const deps = dependencies(async (input) => {
    await gate;
    committed = true;
    return { reference, plan: input.plan };
  });
  deps.scheduleDelivery = (savedReference) => {
    assert.equal(committed, true);
    scheduled.push(savedReference);
  };
  const pending = acceptEnquiryRequest(request(), deps);
  assert.deepEqual(scheduled, []);
  release();
  const response = await pending;
  assert.equal(response.status, 202);
  assert.deepEqual(scheduled, [reference]);
  assert.equal((await response.json()).reference, reference);
});

test("live enquiries match the legacy form without fabricating a notice acknowledgement", async () => {
  const captured: Parameters<SubmissionDependencies["journal"]["accept"]>[0][] = [];
  const deps = { ...dependencies(async input => { captured.push(input); return { reference: input.reference, plan: input.plan }; }), syntheticOnly: false };
  for (const noticeAcknowledged of [undefined, false, true]) {
    const response = await acceptEnquiryRequest(request({ ...body, noticeAcknowledged }), deps);
    assert.equal(response.status, 202);
    const task = captured.at(-1)!.plan[0];
    assert.equal(task.provider, "sheets");
    if (task.provider === "sheets") assert.deepEqual(task.payload.values.slice(20, 22), ["", ""]);
  }
});

test("failed immediate scheduling preserves the committed receipt for recovery", async () => {
  const reference = `enq-${randomUUID()}`;
  const deps = dependencies(async (input) => ({ reference, plan: input.plan }));
  deps.scheduleDelivery = () => { throw new Error("Scheduling unavailable"); };
  const response = await acceptEnquiryRequest(request(), deps);
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { received: true, reference });
});

test("unsafe requests, malformed fields, real identities and unsupported context cannot reach storage", async () => {
  let writes = 0;
  let scheduled = 0;
  const deps = dependencies(async () => { writes++; throw new Error("Must not save"); });
  deps.scheduleDelivery = () => { scheduled++; };
  const cases: [Request, number][] = [
    [request(body, { origin: "https://attacker.invalid" }), 400],
    [request(body, { type: "text/plain" }), 400], [request(body, { key: "invalid" }), 400],
    [request({ ...body, noticeAcknowledged: false }), 422],
    [request({ ...body, noticeVersion: "stale-notice" }), 409],
    [request({ ...body, enquiry: { ...contact, email: "guest@example.com" } }), 422],
    [request({ ...body, enquiry: { ...contact, website: "spam" } }), 422],
    [request({ ...body, path: "https://attacker.invalid/" }), 422],
    [request({ ...body, path: "/unpublished/" }), 422],
    [request({ ...body, padding: "x".repeat(17_000) }), 413],
  ];
  for (const [input, status] of cases) assert.equal((await acceptEnquiryRequest(input, deps)).status, status);
  assert.equal(writes, 0);
  assert.equal(scheduled, 0);
});

test("unknown save outcome never fabricates success and changed idempotency payloads return conflict", async () => {
  const failed = dependencies(async () => { throw new Error("database credentials must stay private"); });
  const response = await acceptEnquiryRequest(request(), failed);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "unavailable" });
  const conflict = dependencies(async () => { throw new EnquiryConflict(); });
  assert.equal((await acceptEnquiryRequest(request(), conflict)).status, 409);
});

test("UI field names and expanded Housing preserve the intended optional phone and eleven fields", () => {
  assert.equal(enquiryFields("apartment", { moveIn: "2026-11-02" }).checkIn, "2026-11-02");
  assert.equal(enquiryFields("contact", { queryType: "hotels" }).service, "hotels");
  const input = enquiryFields("managed-housing", { "full-name": "TEST Company", "email-id": "synthetic@example.invalid",
    phone: "", company: "Synthetic Ltd", city: "gurugram", area: "Synthetic area", start: "2026-11-01",
    duration: "one-to-two-years", residents: "12", units: "6", message: "Synthetic note" }, "company-housing-v1");
  const parsed = validateEnquiry(input);
  assert.equal(parsed.ok, true);
  assert.equal(validateEnquiry({ ...input, units: "1.5" }).ok, false);
  assert.equal(validateEnquiry({ ...input, duration: "3-month" }).ok, false);
  const now = new Date();
  const [task] = buildEnquiryDeliveryPlan(input, { reference: "enq-synthetic-test", submittedAt: now,
    privacyNoticeVersion: "synthetic-only", noticeAcknowledgedAt: now, pageUrl: "https://ahujaresidences.com/managed-housing/", locale: "en", campaign: {} },
  { sheets: { environment: "development" }, salesforce: null, staffMail: null, guestMail: null });
  if (task.provider !== "sheets") throw new Error("Expected Sheet");
  assert.equal(task.payload.values[3], "company-housing-v1");
  assert.deepEqual(task.payload.values.slice(22, 31), ["", "Synthetic Ltd", "gurugram", "Synthetic area", "2026-11-01", "one-to-two-years", 12, 6, "Synthetic note"]);
});
