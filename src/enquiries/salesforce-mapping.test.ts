import assert from "node:assert/strict";
import test from "node:test";
import { prepareSalesforceLead, assertSalesforceLeadDraft, salesforceMappingMetadataMatches } from "./salesforce-mapping.ts";
import { SALESFORCE_STAGING } from "./salesforce-contract.ts";
import { buildEnquiryDeliveryPlan, type DeliveryContext } from "./delivery-plan.ts";
import { validateEnquiry } from "./enquiry.ts";
import schema from "./salesforce-schema.json" with { type: "json" };

const person = { fullName: "TEST Mapping", email: "synthetic@example.invalid", phone: "00123456789" };
const context: DeliveryContext = { reference: "enq-mapping-test", submittedAt: new Date("2026-10-24T12:00:00Z"),
  pageUrl: "https://example.invalid/contact-us/", locale: "ja", propertyId: "1", propertyName: "試験施設",
  campaign: { utm_source: "search", gclid: "synthetic-click" }, privacyNoticeVersion: "synthetic-test-only-v1",
  noticeAcknowledgedAt: new Date("2026-10-24T12:00:00Z") };
const forms = [
  { ...person, kind: "hotel", checkIn: "2026-11-01", checkOut: "2026-11-04", adults: 2, children: 1, message: "試験の宿泊" },
  { ...person, kind: "apartment", checkIn: "2026-11-01", duration: "2-month", message: "試験の住居" },
  { ...person, kind: "contact", service: "meeting-rooms", query: "試験の問い合わせ" },
  { ...person, kind: "managed-housing", service: "hotel", message: "試験の法人住宅" },
  { ...person, kind: "partner", service: "suites", message: "試験の提携" },
  { ...person, kind: "restaurant", bookingDate: "2026-11-01", query: "試験の食事" },
  { ...person, kind: "banquet", location: schema.picklists.hotel.Banquets_Location__c[1], attendees: 10,
    eventDate: "2026-11-02", eventType: "Wedding", details: "試験の宴会" },
  { ...person, kind: "banquets-landing", location: "Delhi", eventDate: "2026-11-02", eventType: "Board meeting", details: "試験のイベント" },
  { ...person, kind: "managed-housing", version: "company-housing-v1", company: "TEST Company", city: "gurugram",
    area: "Sector 42", start: "2026-11-01", duration: "two-plus-years", residents: 10, units: 5, phone: "", message: "試験の詳細" },
];
const sourceOf = (description: unknown) => JSON.parse(String(description).slice(String(description).indexOf("{")));

test("all eight legacy forms and expanded Housing preserve complete normalized input, context and attribution", () => {
  const groups = ["hotel", "apartment", "apartment", "hotel", "apartment", "hotel", "hotel", "hotel", "hotel"] as const;
  forms.forEach((input, index) => {
    const draft = prepareSalesforceLead(input, context);
    assertSalesforceLeadDraft(draft);
    assert.equal(draft.fields.RecordTypeId, SALESFORCE_STAGING.recordTypes[groups[index]]);
    assert.equal(draft.fields.LeadSource, groups[index] === "apartment" ? "Website inquiries" : "Website");
    assert.equal(draft.fields.Status, "New");
    const parsed = validateEnquiry(input); assert.ok(parsed.ok);
    const saved = sourceOf(draft.fields.Description);
    assert.deepEqual(saved.enquiry, parsed.value);
    assert.equal(saved.context.propertyName, context.propertyName);
    assert.equal(saved.context.locale, "ja");
    assert.deepEqual(saved.context.campaign, context.campaign);
    assert.equal(saved.context.privacyNoticeVersion, context.privacyNoticeVersion);
    assert.equal(saved.context.noticeAcknowledgedAt, context.noticeAcknowledgedAt!.toISOString());
    assert.equal(draft.fields.Hotels__c, undefined, "Text must not be copied into an unverified downstream lookup");
    assert.equal(draft.fields.OwnerId, undefined, "Existing ownership flow remains authoritative");
    assert.ok(Object.keys(draft.fields).every(field => !field.startsWith("sfleadcaphfprod__")));
  });
});

test("dates, counts, service choices and apartment durations use verified API values", () => {
  const drafts = forms.map(input => prepareSalesforceLead(input, context));
  assert.deepEqual([drafts[0].fields.Check_in_Date__c, drafts[0].fields.Check_out_Date__c,
    drafts[0].fields.No_of_Adult__c, drafts[0].fields.No_of_Child__c], ["2026-11-01", "2026-11-04", 2, 1]);
  assert.equal(drafts[1].fields.Duration__c, "2 month");
  assert.equal(drafts[1].fields.Event_Date__c, undefined, "Existing redirect supplies its legacy Event Date; do not invent another date");
  assert.equal(drafts[2].fields.What_is_Your_Query_About__c, "Meeting Rooms");
  assert.equal(drafts[3].fields.Type__c, "Hotel");
  assert.equal(drafts[4].fields.Type__c, "Suites");
  assert.equal(drafts[5].fields.Booking_Date__c, "2026-11-01");
  assert.equal(drafts[6].fields.Event_Type_Banquet__c, "Wedding");
  assert.equal(drafts[6].fields.Number_of_Attendees__c, 10);
  assert.equal(drafts[7].fields.Event_Type_Banquet__c, undefined);
  assert.equal(drafts[7].fields.Event_Type__c, "Board meeting");
  assert.equal(drafts[7].fields.Banquets_Location__c, undefined);
  assert.equal(drafts[8].fields.Company, "TEST Company");
  assert.equal(drafts[8].fields.Check_in_Date__c, "2026-11-01");
  assert.equal(drafts[8].fields.No_of_Adult__c, undefined);
  assert.equal(drafts[8].fields.Number_of_Attendees__c, undefined);
  assert.equal(drafts[8].fields.Duration__c, undefined);
  assert.equal(prepareSalesforceLead({ ...forms[1], duration: "12-plus-months" }, context).fields.Duration__c, "12+ month");
});

test("live CRM mappings do not fabricate the removed acknowledgement checkbox", () => {
  for (const input of forms) {
    const draft = prepareSalesforceLead(input, { ...context, privacyNoticeVersion: undefined, noticeAcknowledgedAt: undefined });
    assertSalesforceLeadDraft(draft);
    const source = sourceOf(draft.fields.Description);
    assert.equal(source.context.privacyNoticeVersion, "");
    assert.equal(source.context.noticeAcknowledgedAt, "");
    assert.ok(!String(draft.fields.Description).includes("TEST ENQUIRY — NO ACTION REQUIRED"));
  }
  for (const change of [{ privacyNoticeVersion: undefined }, { noticeAcknowledgedAt: undefined },
    { noticeAcknowledgedAt: new Date("invalid") }, { noticeAcknowledgedAt: new Date("2026-10-25T00:00:00Z") }]) {
    assert.throws(() => prepareSalesforceLead(forms[2], { ...context, ...change }), /acknowledgement/);
  }
});

test("long names/companies have marked display labels and keep full values; oversized optional fields stay in the summary", () => {
  const input = { ...forms[8], fullName: "あ".repeat(100), company: "Company ".repeat(18),
    email: `${"x".repeat(70)}@example.invalid` };
  const draft = prepareSalesforceLead(input, { ...context, campaign: { utm_source: "s".repeat(200) } });
  assertSalesforceLeadDraft(draft);
  assert.ok(String(draft.fields.LastName).length <= 80);
  assert.ok(String(draft.fields.Company).length <= 50);
  assert.match(String(draft.fields.LastName), /full in comments/);
  assert.equal(draft.fields.Email, undefined);
  assert.equal(draft.fields.utm_sources__c, undefined);
  const source = sourceOf(draft.fields.Description);
  assert.equal(source.enquiry.fullName, input.fullName);
  assert.equal(source.enquiry.company, input.company.trim());
  assert.equal(source.enquiry.email, input.email);
  assert.equal(source.context.campaign.utm_source.length, 200);
  const apartment = prepareSalesforceLead({ ...forms[1], fullName: "田".repeat(80) }, context);
  assert.ok(String(apartment.fields.LastName).length <= 40);
  assert.equal(sourceOf(apartment.fields.Description).enquiry.fullName, "田".repeat(80));
});

test("draft guards reject foreign destinations, unapproved fields, wrong choices, limits and references", () => {
  const draft = prepareSalesforceLead(forms[2], context);
  for (const change of [{ instanceUrl: "https://other.my.salesforce.com" }, { apiVersion: "v67.0" },
    { reference: "enq-another-reference" }, { fields: { ...draft.fields, OwnerId: "005000000000000" } },
    { fields: { ...draft.fields, Hotels__c: "unverified property" } },
    { fields: { ...draft.fields, sfleadcaphfprod__External_Lead_ID__c: "unapproved" } },
    { fields: { ...draft.fields, LeadSource: "Website" } },
    { fields: { ...draft.fields, LastName: "x".repeat(41) } },
    { fields: { ...draft.fields, Location__c: "x".repeat(81) } },
    { fields: { ...draft.fields, Type__c: "invented-choice" } }]) {
    assert.throws(() => assertSalesforceLeadDraft({ ...draft, ...change }));
  }
});

test("CRM plans cannot combine with application mail or production Sheets; normal staging remains Sheets/mail only", () => {
  const routing = { sheets: null, salesforce: { environment: "preview" as const }, staffMail: null, guestMail: null };
  assert.equal(buildEnquiryDeliveryPlan(forms[2], context, routing)[0].provider, "salesforce");
  assert.throws(() => buildEnquiryDeliveryPlan(forms[2], context, { ...routing, sheets: { environment: "production" } }), /Preview only/);
  assert.throws(() => buildEnquiryDeliveryPlan(forms[2], context, { ...routing, staffMail: { transport: "microsoft-staging" } }), /notification policy/);
  assert.throws(() => buildEnquiryDeliveryPlan(forms[2], context, { ...routing,
    guestMail: { sender: "a@example.invalid" } }), /notification policy/);
});

function metadata() {
  return { leadCreateable: true, requiredFields: ["LastName", "Company"], fields: Object.entries(schema.fields).map(([name, field]) => ({ name, available: true, ...field })),
    downstreamFields: Object.entries({ Full_Name__c: 40, Name: 80, Company__c: 50, Comments__c: 100000, Mobile__c: 40, Location__c: 80 })
      .map(([name, length]) => ({ name, length, available: true })),
    recordTypePicklists: Object.fromEntries(Object.entries(schema.picklists).map(([group, values]) => [group,
      Object.fromEntries(Object.entries(values).map(([field, entries]) => [field, { controllerValues: {}, values: entries.map(value => ({ value, validFor: [] })) }]))])) };
}

test("metadata preflight rejects permission/limit drift, new required fields and record-type choice dependencies", () => {
  assert.equal(salesforceMappingMetadataMatches(metadata()), true);
  assert.equal(salesforceMappingMetadataMatches({ ...metadata(), leadCreateable: false }), false);
  const missing = metadata(); missing.fields = missing.fields.filter(field => field.name !== "Email");
  assert.equal(salesforceMappingMetadataMatches(missing), false);
  const smaller = metadata(); smaller.downstreamFields.find(field => field.name === "Full_Name__c")!.length = 20;
  assert.equal(salesforceMappingMetadataMatches(smaller), false);
  const required = metadata(); required.requiredFields.push("Unknown_Required__c");
  assert.equal(salesforceMappingMetadataMatches(required), false);
  const changed = metadata(); changed.recordTypePicklists.apartment.LeadSource.values = [];
  assert.equal(salesforceMappingMetadataMatches(changed), false);
  const dependent = metadata(); dependent.recordTypePicklists.hotel.Type__c.controllerValues = { Other__c: 0 };
  assert.equal(salesforceMappingMetadataMatches(dependent), false);
});
