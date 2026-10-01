import assert from "node:assert/strict";
import test from "node:test";
import { buildEnquiryDeliveryPlan, type DeliveryContext, type EnquiryRouting } from "./delivery-plan.ts";
import { deliverEnquiry, enquiryPlanFingerprint, type DeliveryJournal, type DeliveryOutcome } from "./delivery.ts";
import { appendGoogleSheetRow, createSalesforceLead, ProviderRequestError } from "./provider-clients.ts";

const person = { fullName: "Test Guest", email: "guest@example.com", phone: "+91 98765 43210" };
const context: DeliveryContext = {
  reference: "test-ref-123", submittedAt: new Date("2026-10-01T08:00:00Z"),
  pageUrl: "https://example.com/contact-us/", locale: "en",
  campaign: { utm_source: "search", utm_campaign: "autumn" },
};
const contact = { ...person, kind: "contact", service: "hotels", query: "A room, please." };
const routing: EnquiryRouting = {
  sheets: { spreadsheetId: "test-sheet", sheetIds: [659348363] },
  salesforce: {
    instanceUrl: "https://example.my.salesforce.com", apiVersion: "v66.0",
    fields: { LastName: "fullName", Email: "email", Phone: "phone", Description: "query" },
    constants: { Company: "Test Company" },
  },
  staffMail: { sender: "sender@example.com", to: ["team@example.com"], cc: [], subject: "Enquiry" },
  guestMail: { sender: "sender@example.com", replyTo: ["team@example.com"],
    subject: "Enquiry received", text: "Your enquiry was received. This is not a booking confirmation." },
};

test("builds an explicit four-destination plan without enabling the second Contact worksheet", () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  assert.deepEqual(plan.map((task) => task.id), ["sheet-659348363", "salesforce-lead", "staff-email", "guest-email"]);
  assert.deepEqual(plan[0].payload, {
    spreadsheetId: "test-sheet", range: "'Contact Us Enquiries'!A:G",
    values: [context.submittedAt.toISOString(), person.fullName, person.email, person.phone,
      "hotels", contact.query, context.pageUrl],
  });
  const sf = plan.find((task) => task.provider === "salesforce")!;
  assert.equal(sf.payload.fields.Email, person.email);
  assert.equal(sf.payload.fields.Phone, person.phone);
  const staff = plan.find((task) => task.id === "staff-email")!;
  assert.equal(staff.provider, "mail");
  if (staff.provider !== "mail") return;
  assert.deepEqual(staff.payload.replyTo, [person.email]);
  assert.match(staff.payload.text, /utm_source: search/);
  assert.match(staff.payload.text, /Reference: test-ref-123/);
  const both = buildEnquiryDeliveryPlan(contact, context, {
    ...routing, sheets: { ...routing.sheets!, sheetIds: [659348363, 180584958] },
  });
  assert.equal(both.length, 5);
  assert.equal(both[1].provider, "sheets");
  if (both[1].provider === "sheets") assert.deepEqual(both[1].payload.values.slice(-2), ["search", "autumn"]);
});

test("all eight forms retain their form-specific staff details", () => {
  const mailOnly = { ...routing, sheets: null, salesforce: null, guestMail: null };
  const cases = [
    [{ ...person, kind: "hotel", checkIn: "2026-10-01", checkOut: "2026-10-02", adults: 2, children: 1, message: "Stay" }, "Children: 1"],
    [{ ...person, kind: "apartment", checkIn: "2026-10-01", duration: "12-plus-months", message: "Stay" }, "Duration: 12-plus-months"],
    [contact, "Query: A room, please."],
    [{ ...person, kind: "managed-housing", service: "hotel", message: "Team" }, "Service: hotel"],
    [{ ...person, kind: "partner", service: "apartment", message: "Proposal" }, "Message: Proposal"],
    [{ ...person, kind: "restaurant", bookingDate: "2026-10-02", query: "Table" }, "Booking date: 2026-10-02"],
    [{ ...person, kind: "banquet", location: "Delhi", attendees: 200, eventDate: "2026-10-02", eventType: "Meeting", details: "AV" }, "Attendees: 200"],
    [{ ...person, kind: "banquets-landing", location: "KLJ hall", eventDate: "2026-10-02", eventType: "Wedding", details: "Dinner" }, "Event type: Wedding"],
  ] as const;
  for (const [input, expected] of cases) {
    const task = buildEnquiryDeliveryPlan(input, context, mailOnly)[0];
    assert.equal(task.provider, "mail");
    if (task.provider === "mail") assert.ok(task.payload.text.includes(expected));
  }
});

test("fails closed on incomplete routing, wrong worksheets and unsafe context", () => {
  assert.throws(() => buildEnquiryDeliveryPlan(contact, context, {
    ...routing, sheets: { spreadsheetId: "s", sheetIds: [651715201] },
  }), /Worksheet does not belong/);
  assert.throws(() => buildEnquiryDeliveryPlan(contact, context, {
    ...routing, salesforce: { ...routing.salesforce!, fields: { LastName: "eventType" } },
  }), /missing a source/);
  assert.throws(() => buildEnquiryDeliveryPlan(contact, context, {
    ...routing, staffMail: { ...routing.staffMail!, to: ["x@example.com\nBcc:y@example.com"] },
  }), /Invalid email routing/);
  assert.throws(() => buildEnquiryDeliveryPlan(contact, { ...context, pageUrl: "https://example.com/?email=private" }, routing), /canonical URL/);
  assert.throws(() => buildEnquiryDeliveryPlan(contact, context, {
    sheets: null, salesforce: null, staffMail: null, guestMail: null,
  }), /No enquiry destinations/);
});

// Test-only journal. Production must supply atomic durable claims, backoff and
// reconciliation; none of these fixtures is imported by application code.
function mockJournal() {
  const entries = new Map<string, { fingerprint: string; outcome?: DeliveryOutcome }>();
  const acceptedPlan = enquiryPlanFingerprint(buildEnquiryDeliveryPlan(contact, context, routing));
  const journal: DeliveryJournal = {
    async verifyPlan(ref, fingerprint) {
      if (ref !== context.reference || fingerprint !== acceptedPlan) throw new Error("Plan changed or not accepted");
    },
    async claim(ref, id, fingerprint) {
      const key = `${ref}/${id}`;
      const old = entries.get(key);
      if (old) {
        if (old.fingerprint !== fingerprint) throw new Error("Plan changed");
        return old.outcome?.state === "accepted" ? "accepted" : "blocked";
      }
      entries.set(key, { fingerprint });
      return "claimed";
    },
    async record(ref, id, outcome) { entries.get(`${ref}/${id}`)!.outcome = outcome; },
  };
  return { journal, entries };
}

function fakeProvider(calls: string[], failing?: "timeout" | "quota" | "rejected") {
  return (async (url) => {
    const href = String(url);
    calls.push(href);
    if (href.includes("sheets.googleapis.com")) {
      if (failing === "timeout") throw new Error("private token / provider details");
      if (failing) return new Response("private response", { status: failing === "quota" ? 429 : 400 });
      return Response.json({ updates: { updatedRows: 1, updatedRange: "'Contact Us Enquiries'!A2:G2" } });
    }
    if (href.includes("salesforce.com")) return Response.json({ success: true, id: "test-lead" }, { status: 201 });
    return new Response(null, { status: 202 });
  }) as typeof fetch;
}
const tokens = { sheets: "test", salesforce: "test", mail: "test" };

test("concurrent and repeated delivery does not repeat accepted destinations", async () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  const { journal } = mockJournal();
  const calls: string[] = [];
  const run = () => deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls));
  await Promise.all([run(), run()]);
  assert.equal((await run()).complete, true);
  assert.equal(calls.length, 4);
  await assert.rejects(deliverEnquiry("missing-ref", plan, journal, tokens, fakeProvider(calls)), /not accepted/);
  assert.equal(calls.length, 4);
});

test("uncertain delivery is held for reconciliation while other destinations complete", async () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  const { journal, entries } = mockJournal();
  const calls: string[] = [];
  const first = await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls, "timeout"));
  assert.equal(first.complete, false);
  assert.equal(first.results[0].state, "unknown");
  assert.equal(first.results.slice(1).every((item) => item.state === "accepted"), true);
  assert.deepEqual(entries.get(`${context.reference}/sheet-659348363`)?.outcome, { state: "unknown" });
  const second = await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls));
  assert.equal(second.results[0].state, "blocked");
  assert.equal(calls.length, 4, "neither the uncertain request nor successful destinations are resent");
});

test("only a known retryable rejection is eligible for later retry", async () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  const { journal, entries } = mockJournal();
  const calls: string[] = [];
  await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls, "quota"));
  const key = `${context.reference}/sheet-659348363`;
  assert.deepEqual(entries.get(key)?.outcome, { state: "rejected", retryable: true, retryAfterMs: 60_000 });
  // Simulate the durable scheduler making a confirmed rejection eligible after backoff.
  entries.delete(key);
  assert.equal((await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls))).complete, true);
  assert.equal(calls.length, 5, "only the rejected worksheet append retries");
});

test("missing access, changed plans and journal outages cannot silently send or resend", async () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  const { journal } = mockJournal();
  const calls: string[] = [];
  await assert.rejects(deliverEnquiry(context.reference, plan, journal, {}, fakeProvider(calls)), /access is missing/);
  assert.equal(calls.length, 0);
  const broken = { ...journal, async record() { throw new Error("Storage unavailable"); } };
  await assert.rejects(deliverEnquiry(context.reference, plan, broken, tokens, fakeProvider(calls)), /Storage unavailable/);
  assert.equal(calls.length, 1);
  const resumed = await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls));
  assert.equal(resumed.results[0].state, "blocked");
  assert.equal(calls.length, 4);
  const changed = buildEnquiryDeliveryPlan({ ...contact, query: "Changed" }, context, routing);
  await assert.rejects(deliverEnquiry(context.reference, changed, journal, tokens, fakeProvider(calls)), /Plan changed/);
  assert.equal(calls.length, 4);
});

test("provider clients reject unsafe endpoints and treat malformed success as uncertain", async () => {
  const calls: string[] = [];
  const sf = { accessToken: "test", apiVersion: "v66.0", fields: { LastName: "Test", Company: "Test" } };
  for (const instanceUrl of ["http://example.my.salesforce.com", "https://example.com", "https://example.my.salesforce.com/other", "https://example.my.salesforce.com:1234"] ) {
    await assert.rejects(createSalesforceLead({ ...sf, instanceUrl }, fakeProvider(calls)), /Invalid Salesforce/);
  }
  assert.equal(calls.length, 0);
  const malformed = (async () => new Response("not json", { status: 200 })) as typeof fetch;
  await assert.rejects(appendGoogleSheetRow({ accessToken: "test", spreadsheetId: "test", range: "A:G", values: [] }, malformed),
    (error: unknown) => error instanceof ProviderRequestError && error.outcome === "unknown" && !error.retryable);
  const falseSuccess = (async () => Response.json({ id: "test", success: false }, { status: 201 })) as typeof fetch;
  await assert.rejects(createSalesforceLead({ ...sf, instanceUrl: "https://example.my.salesforce.com" }, falseSuccess), /did not confirm/);
  const quota = (async () => new Response(null, { status: 429, headers: { "Retry-After": "300" } })) as typeof fetch;
  await assert.rejects(createSalesforceLead({ ...sf, instanceUrl: "https://example.my.salesforce.com" }, quota),
    (error: unknown) => error instanceof ProviderRequestError && error.retryAfterMs === 300_000);
});
