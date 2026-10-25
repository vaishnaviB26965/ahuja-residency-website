import assert from "node:assert/strict";
import test from "node:test";
import { validateEnquiry } from "./enquiry.ts";
import { prepareSalesforceLead } from "./salesforce-mapping.ts";
import {
  appendGoogleSheetRow,
  createSalesforceLead,
  sendMicrosoftMail,
} from "./provider-clients.ts";

const person = {
  fullName: " Ada Guest ",
  email: " ADA@example.com ",
  phone: "+91 98765 43210",
};

test("validates and normalizes a hotel enquiry without accepting unsafe input", () => {
  const input = {
    ...person, kind: "hotel", checkIn: "2026-10-01", checkOut: "2026-10-03",
    adults: "2", children: "0", message: " Two rooms, please. ",
  };
  const result = validateEnquiry(input);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.value.fullName, "Ada Guest");
  assert.equal(result.value.email, "ada@example.com");
  assert.equal(result.value.kind, "hotel");
  assert.equal(result.value.phone, "+91 98765 43210");

  for (const change of [
    { checkOut: "2026-10-01" },
    { checkIn: "2026-02-30" },
    { email: "guest@example.com\r\nBcc: someone@example.com" },
    { phone: "not a phone" },
    { website: "filled by bot" },
  ]) {
    assert.equal(validateEnquiry({ ...input, ...change }).ok, false);
  }
});

test("rejects malformed or unsupported form variants", () => {
  assert.equal(validateEnquiry(null).ok, false);
  assert.equal(validateEnquiry({ ...person, kind: "other" }).ok, false);
  assert.equal(validateEnquiry({ ...person, kind: "contact", service: "unknown", query: "Hi" }).ok, false);
  assert.equal(validateEnquiry({ ...person, kind: "apartment", checkIn: "2026-10-01", duration: "999-month", message: "Hi" }).ok, false);
  assert.equal(validateEnquiry({ ...person, kind: "restaurant", bookingDate: "2026-02-30", query: "Hi" }).ok, false);
  assert.equal(validateEnquiry({ ...person, kind: "banquet", location: "Delhi", attendees: 1001, eventDate: "2026-10-01", eventType: "Meeting" }).ok, false);
  const optionalMessage = validateEnquiry({ ...person, kind: "contact", service: "hotels" });
  assert.equal(optionalMessage.ok, true);
  if (optionalMessage.ok && optionalMessage.value.kind === "contact") {
    assert.equal(optionalMessage.value.query, "");
  }
});

test("provider clients form documented requests and never make network calls during this test", async () => {
  const calls: { url: string; init: RequestInit }[] = [];
  const fakeHttp = (async (url: string | URL | Request, init: RequestInit) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("sheets.googleapis.com")) {
      return Response.json({ updates: { updatedRows: 1, updatedRange: "'Hotels Enquiries'!A2:J2" } });
    }
    if (String(url).includes("salesforce.com")) return Response.json({ id: "00Q000000000001AAA", success: true }, { status: 201 });
    return new Response(null, { status: 202 });
  }) as typeof fetch;

  await appendGoogleSheetRow({
    accessToken: "test-token", spreadsheetId: "sheet-id", range: "'Hotels Enquiries'!A1:J1",
    values: ["2026-09-27", "Ada"],
  }, fakeHttp);
  const draft = prepareSalesforceLead({ ...person, kind: "contact", service: "hotels", query: "Synthetic" }, {
    reference: "enq-transport-test", submittedAt: new Date("2026-10-24T00:00:00Z"), pageUrl: "https://example.invalid/contact-us/",
    locale: "en", campaign: {}, privacyNoticeVersion: "synthetic-only", noticeAcknowledgedAt: new Date("2026-10-24T00:00:00Z"),
  });
  await createSalesforceLead({ accessToken: "test-token", draft }, fakeHttp);
  await sendMicrosoftMail({
    accessToken: "test-token", sender: "reservations@example.com",
    to: ["team@example.com"], replyTo: ["guest@example.com"],
    subject: "Enquiry", text: "Test message",
  }, fakeHttp);

  assert.match(calls[0].url, /valueInputOption=RAW&insertDataOption=INSERT_ROWS/);
  assert.deepEqual(JSON.parse(String(calls[0].init.body)), { values: [["2026-09-27", "Ada"]] });
  assert.match(calls[1].url, /\/services\/data\/v68\.0\/sobjects\/Lead\/$/);
  assert.deepEqual(JSON.parse(String(calls[1].init.body)), draft.fields);
  assert.match(calls[2].url, /\/users\/reservations%40example.com\/sendMail$/);
  assert.equal(JSON.parse(String(calls[2].init.body)).message.replyTo[0].emailAddress.address, "guest@example.com");
  for (const call of calls) {
    assert.equal(call.init.redirect, "error");
    assert.ok(call.init.signal instanceof AbortSignal);
  }
});

test("requires the observed apartment message and rejects blank or non-decimal counts", () => {
  assert.equal(validateEnquiry({ ...person, kind: "apartment", checkIn: "2026-10-01", duration: "1-month" }).ok, false);
  for (const children of [" ", "\n", "0x10", "1e1", "1.0", false, null]) {
    assert.equal(validateEnquiry({ ...person, kind: "hotel", checkIn: "2026-10-01",
      checkOut: "2026-10-03", adults: "2", children, message: "Stay" }).ok, false);
  }
});

test("provider failures do not expose response bodies or claim delivery", async () => {
  const fail = (async () => new Response("private provider response", { status: 500 })) as typeof fetch;
  await assert.rejects(
    appendGoogleSheetRow({ accessToken: "x", spreadsheetId: "s", range: "A1", values: ["x"] }, fail),
    /^Error: Google Sheets append failed \(500\)$/,
  );
  await assert.rejects(
    sendMicrosoftMail({ accessToken: "x", sender: "a@example.com", to: ["b@example.com"], subject: "x", text: "x" }, fail),
    /^Error: Microsoft Graph sendMail failed \(500\)$/,
  );
});
