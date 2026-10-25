import assert from "node:assert/strict";
import test from "node:test";
import { buildEnquiryDeliveryPlan, type DeliveryContext, type EnquiryRouting } from "./delivery-plan.ts";
import { deliverEnquiry, enquiryPlanFingerprint, type DeliveryJournal, type DeliveryOutcome } from "./delivery.ts";
import { appendGoogleSheetRow, createSalesforceLead, ProviderRequestError } from "./provider-clients.ts";
import { getTrackerDestination } from "./tracker-destinations.ts";

const person = { fullName: "Test Guest", email: "guest@example.com", phone: "+91 98765 43210" };
const context: DeliveryContext = {
  reference: "test-ref-123", submittedAt: new Date("2026-10-01T08:00:00Z"),
  pageUrl: "https://example.com/contact-us/", locale: "en",
  campaign: { utm_source: "search", utm_campaign: "autumn" },
  privacyNoticeVersion: "2026-10", noticeAcknowledgedAt: new Date("2026-10-01T08:00:00Z"),
};
const contact = { ...person, kind: "contact" as const, service: "hotels", query: "A room, please." };
const routing: EnquiryRouting = {
  sheets: { environment: "preview" },
  salesforce: {
    instanceUrl: "https://example.my.salesforce.com", apiVersion: "v66.0",
    fields: { LastName: "fullName", Email: "email", Phone: "phone", Description: "query" },
    constants: { Company: "Test Company" },
  },
  staffMail: { sender: "sender@example.com", subject: "Enquiry" },
  guestMail: { sender: "sender@example.com", replyTo: ["team@example.com"],
    subject: "Enquiry received", text: "Your enquiry was received. This is not a booking confirmation." },
};

test("routes Contact once to the provisioned TEST schema with attribution and reference", () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  assert.deepEqual(plan.map((task) => task.id), ["sheet-1713927453", "salesforce-lead", "staff-email", "guest-email"]);
  assert.equal(plan[0].provider, "sheets");
  if (plan[0].provider !== "sheets") return;
  assert.equal(plan[0].payload.spreadsheetId, getTrackerDestination("preview", "contact").spreadsheetId);
  assert.equal(plan[0].payload.range, "'Contact Us Enquiries'!A:AF");
  assert.equal(plan[0].payload.values[0], context.reference);
  assert.equal(plan[0].payload.values[13], "search");
  assert.deepEqual(plan[0].payload.values.slice(22, 24), ["hotels", contact.query]);
  assert.equal(plan[0].payload.values[25], "New");
  const sf = plan.find((task) => task.provider === "salesforce")!;
  assert.equal(sf.payload.fields.Email, person.email);
  assert.equal(sf.payload.fields.Phone, person.phone);
  const staff = plan.find((task) => task.id === "staff-email")!;
  assert.equal(staff.provider, "mail");
  if (staff.provider !== "mail") return;
  assert.deepEqual(staff.payload.replyTo, [person.email]);
  assert.match(staff.payload.text, /utm_source: search/);
  assert.match(staff.payload.text, /Reference: test-ref-123/);
  const production = buildEnquiryDeliveryPlan(contact, context, {
    ...routing, sheets: { environment: "production" },
  });
  assert.equal(production.length, 4);
  assert.equal(production[0].provider, "sheets");
  if (production[0].provider === "sheets") assert.equal(production[0].payload.sheetId, 164694091);
});

test("all eight forms use approved staff recipients without SEM and retain their form-specific details", () => {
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
  const expectedRecipients = {
    hotel: [["reservations@ahujaresidency.com"], ["namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]],
    contact: [["reservations@ahujaresidency.com"], ["namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]],
    apartment: [["sandeep@ahujaresidency.com", "namrata.bhujel@ahujaresidency.com"], ["reservations@ahujaresidency.com", "seo@digitactix.com"]],
    "managed-housing": [["sandeep@ahujaresidency.com", "namrata.bhujel@ahujaresidency.com"], ["seo@digitactix.com"]],
    partner: [["medha.tiwari@ahujaresidency.com"], ["namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]],
    restaurant: [["jai.nautiyal@ahujaresidency.com"], ["namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]],
    banquet: [["jai.nautiyal@ahujaresidency.com"], ["rudra.singh@ahujaresidency.com", "namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]],
    "banquets-landing": [["jai.nautiyal@ahujaresidency.com"], ["rudra.singh@ahujaresidency.com", "namrata.bhujel@ahujaresidency.com", "seo@digitactix.com"]],
  };
  for (const [input, expected] of cases) {
    const task = buildEnquiryDeliveryPlan(input, context, mailOnly)[0];
    assert.equal(task.provider, "mail");
    if (task.provider === "mail") {
      assert.ok(task.payload.text.includes(expected));
      assert.deepEqual([task.payload.to, task.payload.cc], expectedRecipients[input.kind]);
      assert.ok(![...task.payload.to, ...task.payload.cc].includes("sem@digitactix.com"));
      assert.deepEqual(task.payload.replyTo, [person.email]);
      task.payload.cc.push("mutated@example.invalid");
      const next = buildEnquiryDeliveryPlan(input, context, mailOnly)[0];
      if (next.provider === "mail") assert.ok(!next.payload.cc.includes("mutated@example.invalid"), "One saved plan cannot change later recipients");
    }
  }
});

test("fails closed on incomplete routing, wrong worksheets and unsafe context", () => {
  assert.throws(() => buildEnquiryDeliveryPlan(contact, context, {
    ...routing, sheets: { environment: "other" as "preview" },
  }), /Unknown Google tracker environment/);
  assert.throws(() => buildEnquiryDeliveryPlan(contact, { ...context, privacyNoticeVersion: undefined }, routing), /privacy notice/);
  assert.throws(() => buildEnquiryDeliveryPlan(contact, context, {
    ...routing, salesforce: { ...routing.salesforce!, fields: { LastName: "eventType" } },
  }), /missing a source/);
  assert.throws(() => buildEnquiryDeliveryPlan(contact, context, {
    ...routing, staffMail: { ...routing.staffMail!, sender: "x@example.com\nBcc:y@example.com" },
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
  return (async (url, init) => {
    const href = String(url);
    const target = getTrackerDestination("preview", "contact");
    if (href.includes("sheets.googleapis.com") && (!init?.method || init.method === "GET")) {
      if (href.includes("/values/")) return Response.json({ values: [[context.reference]] });
      return Response.json({ spreadsheetId: target.spreadsheetId, sheets: [{
        properties: { sheetId: target.sheetId, title: target.title },
        tables: [{ tableId: target.tableId, range: { sheetId: target.sheetId, endRowIndex: 2, endColumnIndex: target.headers.length } }],
        data: [{ rowData: [{ values: target.headers.map((stringValue) => ({ userEnteredValue: { stringValue } })) }] }],
      }] });
    }
    calls.push(href);
    if (href.includes("sheets.googleapis.com")) {
      if (failing === "timeout") throw new Error("private token / provider details");
      if (failing) return new Response("private response", { status: failing === "quota" ? 429 : 400 });
      return Response.json({ updates: { updatedRows: 1, updatedRange: "'Contact Us Enquiries'!A2:AF2" } });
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
  assert.deepEqual(entries.get(`${context.reference}/sheet-1713927453`)?.outcome, { state: "unknown" });
  const second = await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls));
  assert.equal(second.results[0].state, "blocked");
  assert.equal(calls.length, 4, "neither the uncertain request nor successful destinations are resent");
});

test("only a known retryable rejection is eligible for later retry", async () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  const { journal, entries } = mockJournal();
  const calls: string[] = [];
  await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls, "quota"));
  const key = `${context.reference}/sheet-1713927453`;
  assert.deepEqual(entries.get(key)?.outcome, { state: "rejected", retryable: true, retryAfterMs: 60_000 });
  // Simulate the durable scheduler making a confirmed rejection eligible after backoff.
  entries.delete(key);
  assert.equal((await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls))).complete, true);
  assert.equal(calls.length, 5, "only the rejected worksheet append retries");
});

test("one unavailable identity leaves its task pending while other destinations finish", async () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  const { journal, entries } = mockJournal();
  const calls: string[] = [];
  const result = await deliverEnquiry(context.reference, plan, journal, { ...tokens, salesforce: "" }, fakeProvider(calls));
  assert.equal(result.complete, false);
  assert.equal(result.results.find((item) => item.taskId === "salesforce-lead")?.state, "blocked");
  assert.equal(entries.has(`${context.reference}/salesforce-lead`), false);
  assert.equal(calls.length, 3);
  assert.equal((await deliverEnquiry(context.reference, plan, journal, tokens, fakeProvider(calls))).complete, true);
  assert.equal(calls.length, 4, "only the previously unclaimed destination sends");
});

test("missing access, changed plans and journal outages cannot silently send or resend", async () => {
  const plan = buildEnquiryDeliveryPlan(contact, context, routing);
  const { journal } = mockJournal();
  const calls: string[] = [];
  assert.equal((await deliverEnquiry(context.reference, plan, journal, {}, fakeProvider(calls))).complete, false);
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
