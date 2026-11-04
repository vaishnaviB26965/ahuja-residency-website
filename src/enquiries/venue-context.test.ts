import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import type { Venue } from "../payload-types.ts";
import { resolvePublishedVenueContext, venueKeysForPage } from "./venue-context.ts";
import { acceptEnquiryRequest, type SubmissionDependencies } from "./submission.ts";
import { isProductionSalesforceTask } from "./production-salesforce.ts";
import { isProductionStaffMail } from "./production-mail.ts";
import { EnquiryConflict } from "./journal.ts";
import schema from "./salesforce-schema.json" with { type: "json" };

const venue = { id: 9, key: "klj-oasis-banquet", name: "Oasis Banquet Hall", venueType: "banquet", _status: "published",
  property: { id: 6, name: "AR Suites by Ahuja Residences, KLJ Square, Gurugram", _status: "published" } } as Venue;
const page = { _status: "published", venues: [{ venueKey: venue.key }] };
const input = { kind: "banquet" as const, fullName: "TEST Venue", email: "test@example.invalid", phone: "0000000000",
  location: venue.key, attendees: 20, eventDate: "2026-12-01", eventType: "Corporate", details: "Synthetic request" };

test("venue choices come from the published page's current references", () => {
  assert.deepEqual(venueKeysForPage("/banquets", page), [venue.key]);
  assert.deepEqual(venueKeysForPage("/asagao", { _status: "published", hero: { venueKey: "klj-asagao" } }), ["klj-asagao"]);
  assert.deepEqual(venueKeysForPage("/cafe-breeze", { _status: "published", locationPanel: { locations: [{ venueKey: "klj-cafe-breeze" }] } }), ["klj-cafe-breeze"]);
  assert.deepEqual(venueKeysForPage("/banquets", { ...page, _status: "draft" }), []);
});

test("only a matching published venue and parent can supply trusted delivery context", () => {
  const result = resolvePublishedVenueContext("/banquets", input, venue.key, page, venue)!;
  assert.equal(result.propertyId, "6"); assert.equal(result.venueId, "9");
  assert.ok(schema.picklists.hotel.Banquets_Location__c.includes(result.canonicalLocation!));
  for (const candidate of [undefined, { ...venue, _status: "draft" }, { ...venue, property: 6 },
    { ...venue, property: { ...venue.property as object, _status: "draft" } }, { ...venue, venueType: "restaurant" }]) {
    assert.equal(resolvePublishedVenueContext("/banquets", input, venue.key, page, candidate as Venue | undefined), undefined);
  }
  assert.equal(resolvePublishedVenueContext("/banquets", input, "forged", page, venue), undefined);
  assert.equal(resolvePublishedVenueContext("/banquets", { ...input, location: "Untrusted label" }, venue.key, page, venue), undefined);
  assert.equal(resolvePublishedVenueContext("/banquets", input, venue.key, { ...page, venues: [] }, venue), undefined);
});

test("a restaurant page permits dining and event requests only for its own restaurant", () => {
  const restaurant = { ...venue, key: "klj-asagao", venueType: "restaurant" } as Venue;
  const source = { _status: "published", hero: { venueKey: restaurant.key } };
  const dining = { kind: "restaurant" as const, fullName: input.fullName, email: input.email, phone: input.phone, bookingDate: input.eventDate, query: "" };
  assert.ok(resolvePublishedVenueContext("/asagao", dining, restaurant.key, source, restaurant));
  assert.ok(resolvePublishedVenueContext("/asagao", { ...input, location: restaurant.key }, restaurant.key, source, restaurant));
  assert.equal(resolvePublishedVenueContext("/banquets", dining, restaurant.key, page, restaurant), undefined);
});

test("both languages save one canonical venue plan compatible with existing production delivery", async (t) => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("No provider calls permitted"); });
  for (const locale of ["en", "ja"] as const) {
    const saved = new Map<string, Parameters<SubmissionDependencies["journal"]["accept"]>[0]>();
    const path = `${locale === "ja" ? "/ja" : ""}/banquets/`;
    const key = randomUUID();
    const body = { enquiry: input, path, locale, venueKey: venue.key, noticeVersion: "sheets-enquiry-v1" };
    const request = (data = body) => new Request("https://example.invalid/api/enquiries/", { method: "POST",
      headers: { Origin: "https://example.invalid", "Content-Type": "application/json", "Idempotency-Key": key }, body: JSON.stringify(data) });
    const deps: SubmissionDependencies = {
      syntheticOnly: false, retentionDays: 7, noticeVersion: body.noticeVersion,
      routing: { sheets: { environment: "production" }, salesforce: { environment: "production" }, staffMail: { transport: "microsoft-production" }, guestMail: null },
      async resolveContext(enquiry, candidate, language, selected) {
        if (candidate !== path || language !== locale) return undefined;
        const context = resolvePublishedVenueContext("/banquets", enquiry, selected, page, venue);
        return context ? { pageUrl: `https://example.invalid${path}`, ...context } : undefined;
      },
      journal: { async accept(value) {
        const old = saved.get(value.key);
        if (old && old.payloadHash !== value.payloadHash) throw new EnquiryConflict();
        if (!old) saved.set(value.key, value);
        return { reference: (old ?? value).reference, plan: (old ?? value).plan };
      } }, scheduleDelivery() {},
    };
    assert.equal((await acceptEnquiryRequest(request({ ...body, venueKey: "forged" }), deps)).status, 422);
    const first = await acceptEnquiryRequest(request(), deps);
    const second = await acceptEnquiryRequest(request(), deps);
    assert.equal(first.status, 202); assert.deepEqual(await first.json(), await second.json()); assert.equal(saved.size, 1);
    const record = [...saved.values()][0];
    assert.equal(record.plan.length, 3);
    const sheet = record.plan.find(task => task.provider === "sheets")!;
    if (sheet.provider !== "sheets") throw new Error("Missing Sheet plan");
    assert.deepEqual(sheet.payload.values.slice(4, 8), ["6", venue.property && typeof venue.property === "object" ? venue.property.name : "", "9", venue.name]);
    assert.equal(sheet.payload.values[22], resolvePublishedVenueContext("/banquets", input, venue.key, page, venue)!.canonicalLocation);
    assert.ok(record.plan.some(task => isProductionSalesforceTask(task, record.reference, record.plan)));
    assert.ok(record.plan.some(task => isProductionStaffMail(task, record.reference, record.plan)));
  }
});
