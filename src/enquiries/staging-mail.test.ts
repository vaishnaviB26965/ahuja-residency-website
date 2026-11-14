import assert from "node:assert/strict";
import test from "node:test";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { deliverEnquiry, type DeliveryClaim, type DeliveryJournal } from "./delivery.ts";
import type { PostgresEnquiryJournal } from "./journal.ts";
import { ProviderRequestError, sendResendMail } from "./provider-clients.ts";
import { STAGING_MAIL } from "./staging-mail.ts";
import { processEnquiryQueue } from "./worker.ts";

const reference = "enq-synthetic-resend-test";
const context = { reference, submittedAt: new Date("2026-10-19T12:00:00Z"),
  pageUrl: "https://example.invalid/contact-us/", locale: "en" as const, campaign: {} };
const input = { kind: "contact", fullName: "TEST Mail Review", email: "review@example.invalid",
  phone: "00123456789", service: "hotels", query: "Synthetic notification check" };
const routing = { sheets: null, salesforce: null, guestMail: null,
  staffMail: { transport: "resend-staging" as const } };
const key = "re_synthetic_test_key_only";
const receipt = "01a1513b-8f30-7265-81df-a806efb57590";

function mailTask() {
  const task = buildEnquiryDeliveryPlan(input, context, routing)[0];
  assert.equal(task.provider, "resend");
  if (task.provider !== "resend") throw new Error("Missing synthetic mail");
  return task;
}

test("staging mail sends only to the reviewer and shows approved staff routing in its body", () => {
  const task = mailTask();
  assert.deepEqual(task.payload.to, ["akshaypatel.y@gmail.com"]);
  assert.deepEqual(task.payload.cc, []);
  assert.match(task.payload.text, /Intended To: reservations@ahujaresidency.com/);
  assert.match(task.payload.text, /Intended CC: namrata.bhujel@ahujaresidency.com, seo@digitactix.com/);
  assert.ok(!task.payload.text.includes("sem@digitactix.com"));
  assert.throws(() => buildEnquiryDeliveryPlan({ ...input, email: "guest@example.com" }, context, routing), /synthetic input/);
  assert.throws(() => buildEnquiryDeliveryPlan({ ...input, fullName: "Guest" }, context, routing), /synthetic input/);
});

test("the worker rejects changed recipients, sender, reply address or reference before claiming mail", async () => {
  const task = mailTask();
  const mutations = [
    { to: ["reservations@ahujaresidency.com"] }, { to: [STAGING_MAIL.recipient, "guest@example.com"] },
    { cc: ["seo@digitactix.com"] }, { sender: "reservations@ahujaresidency.com" },
    { replyTo: ["guest@example.com"] }, { subject: "Different reference" }, { text: "Unmarked message" },
  ];
  for (const change of mutations) {
    const journal: DeliveryJournal = { async verifyPlan() { throw new Error("Must not verify altered plan"); },
      async claim() { throw new Error("Must not claim"); }, async record() {} };
    const store: Pick<PostgresEnquiryJournal, "processBatch" | "recordWorkerHeartbeat" | "health"> = {
      async processBatch(run) { await run({ reference, plan: [{ ...task, payload: { ...task.payload, ...change } }] }, journal); return { processed: 1 }; },
      async recordWorkerHeartbeat() { throw new Error("Must not report healthy"); },
      async health() { throw new Error("Must not read health"); },
    };
    await assert.rejects(processEnquiryQueue(store, "preview", { reference, resendKey: key,
      acquireToken: async () => "synthetic" }), /approved environment/);
  }
});

test("mail stays blocked without explicit Preview access, while approved synthetic mail can progress", async () => {
  let sent = 0;
  const task = mailTask();
  const journal: DeliveryJournal = { async verifyPlan() {}, async claim() { return "claimed"; },
    async record(_reference, _task, outcome) { assert.deepEqual(outcome, { state: "accepted", receipt }); } };
  const store: Pick<PostgresEnquiryJournal, "processBatch" | "recordWorkerHeartbeat" | "health"> = {
    async processBatch(run) { await run({ reference, plan: [task] }, journal); return { processed: 1 }; },
    async recordWorkerHeartbeat() {}, async health() { return { pending: 0, unknown: 0, interrupted: 0,
      rejected: 0, maintenance: 0, overdue:0,heldStaffMail:0,overdueHeldStaffMail:0,heartbeatAgeSeconds: 0 }; },
  };
  const options = { reference, acquireToken: async () => "synthetic", http: (async () => {
    sent++; return Response.json({ id: receipt });
  }) as typeof fetch };
  await assert.rejects(processEnquiryQueue(store, "preview", options), /approved environment/);
  for (const environment of ["production", "development"] as const) {
    await assert.rejects(processEnquiryQueue(store, environment, { ...options, resendKey: key }), /restricted/);
  }
  assert.equal(sent, 0);
  assert.equal((await processEnquiryQueue(store, "preview", { ...options, resendKey: key })).processed, 1);
  assert.equal(sent, 1);
});

test("Resend uses one stable idempotency key and uncertain or accepted mail cannot replay", async () => {
  for (const uncertain of [false, true]) {
    let claims: DeliveryClaim = "claimed";
    let requests = 0;
    const journal: DeliveryJournal = { async verifyPlan() {}, async claim() { return claims; },
      async record(_reference, _task, outcome) { claims = outcome.state === "accepted" ? "accepted" : "blocked"; } };
    const http = (async (url, init) => {
      assert.equal(String(url), "https://api.resend.com/emails");
      assert.equal(new Headers(init?.headers).get("Idempotency-Key"), `ahuja-enquiry/${reference}/staff-email`);
      assert.equal(new Headers(init?.headers).get("Authorization"), `Bearer ${key}`);
      assert.equal(init?.redirect, "error");
      const payload = JSON.parse(String(init?.body));
      assert.deepEqual(payload.to, [STAGING_MAIL.recipient]);
      requests++;
      if (uncertain) throw new Error("Synthetic timeout after possible send");
      return Response.json({ id: receipt });
    }) as typeof fetch;
    const first = await deliverEnquiry(reference, [mailTask()], journal, { resend: key }, http);
    assert.equal(first.results[0].state, uncertain ? "unknown" : "accepted");
    await deliverEnquiry(reference, [mailTask()], journal, { resend: key }, http);
    assert.equal(requests, 1);
  }
});

test("Resend only accepts confirmed receipts; only explicit quota rejection can retry", async () => {
  const request = { ...mailTask().payload, apiKey: key, idempotencyKey: `ahuja-enquiry/${reference}/staff-email` };
  for (const response of [Response.json({}), Response.json({ id: "invalid" }), new Response("not-json"), new Response(null, { status: 500 })]) {
    await assert.rejects(sendResendMail(request, (async () => response) as typeof fetch),
      (error: unknown) => error instanceof ProviderRequestError && error.outcome === "unknown" && !error.retryable);
  }
  await assert.rejects(sendResendMail(request, (async () => new Response(null, { status: 429,
    headers: { "Retry-After": "120" } })) as typeof fetch),
  (error: unknown) => error instanceof ProviderRequestError && error.outcome === "rejected" && error.retryAfterMs === 120_000);
  await assert.rejects(sendResendMail(request, (async () => new Response(null, { status: 403 })) as typeof fetch),
    (error: unknown) => error instanceof ProviderRequestError && error.outcome === "rejected" && !error.retryable);
});
