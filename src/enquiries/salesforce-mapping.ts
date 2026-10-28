import { createHash } from "node:crypto";
import { validateEnquiry, type EnquiryKind } from "./enquiry.ts";
import type { DeliveryContext } from "./delivery-plan.ts";
import { readCampaignParameters } from "../campaign-parameters.ts";
import { SALESFORCE_STAGING } from "./salesforce-contract.ts";
import schema from "./salesforce-schema.json" with { type: "json" };

export const SALESFORCE_MAPPING_VERSION = "ahuja-website-lead-v1";
const summaryPrefix = "Ahuja website enquiry v1";
const referencePattern = /^[A-Za-z0-9_-]{8,100}$/;

/** Preserve the eight legacy record-type choices; do not change ownership flows. */
export const SALESFORCE_FORM_RECORD_TYPES: Record<EnquiryKind, "apartment" | "hotel"> = {
  hotel: "hotel", apartment: "apartment", contact: "apartment", "managed-housing": "hotel",
  partner: "apartment", restaurant: "hotel", banquet: "hotel", "banquets-landing": "hotel",
};

export type SalesforceLeadDraft = {
  contract: typeof SALESFORCE_MAPPING_VERSION;
  instanceUrl: string;
  apiVersion: string;
  reference: string;
  submittedAt: string;
  fingerprint: string;
  /** Safe field names/reasons only. Full original values remain in Description. */
  warnings: string[];
  fields: Record<string, string | number>;
};

/** Pure preparation, with no credentials, queries, writes or activation flag. */
export function prepareSalesforceLead(input: unknown, context: DeliveryContext): SalesforceLeadDraft {
  const parsed = validateEnquiry(input);
  if (!parsed.ok) throw new Error("Invalid Salesforce enquiry");
  if (!referencePattern.test(context.reference) || !["en", "ja"].includes(context.locale) ||
    !Number.isFinite(context.submittedAt.getTime())) {
    throw new Error("Salesforce enquiry requires a reference and timestamp");
  }
  if ((context.privacyNoticeVersion !== undefined || context.noticeAcknowledgedAt !== undefined) &&
    (!context.privacyNoticeVersion?.trim() || !context.noticeAcknowledgedAt ||
      !Number.isFinite(context.noticeAcknowledgedAt.getTime()) || context.noticeAcknowledgedAt > context.submittedAt)) {
    throw new Error("Salesforce enquiry requires a valid notice acknowledgement when supplied");
  }
  const page = new URL(context.pageUrl);
  if (page.protocol !== "https:" || page.username || page.password || page.search || page.hash) {
    throw new Error("Salesforce source must be a canonical HTTPS page");
  }
  const enquiry = parsed.value;
  const group = SALESFORCE_FORM_RECORD_TYPES[enquiry.kind];
  const choices = schema.picklists[group];
  const campaign = readCampaignParameters(new URLSearchParams(context.campaign));
  const warnings: string[] = [];
  const source = {
    enquiry,
    context: { reference: context.reference, submittedAt: context.submittedAt.toISOString(), pageUrl: context.pageUrl,
      locale: context.locale, propertyId: context.propertyId ?? "", propertyName: context.propertyName ?? "",
      venueId: context.venueId ?? "", venueName: context.venueName ?? "",
      privacyNoticeVersion: context.privacyNoticeVersion ?? "",
      noticeAcknowledgedAt: context.noticeAcknowledgedAt?.toISOString() ?? "", campaign },
  };
  const fingerprint = createHash("sha256").update(JSON.stringify(source)).digest("hex");
  const fields: Record<string, string | number> = {
    RecordTypeId: SALESFORCE_STAGING.recordTypes[group],
    LastName: label(enquiry.fullName, group === "apartment" ? 40 : 80, "LastName", warnings),
    Company: label(enquiry.kind === "managed-housing" && enquiry.version === "company-housing-v1"
      ? enquiry.company : "Ahuja Residences", 50, "Company", warnings),
    Status: "New", LeadSource: group === "apartment" ? "Website inquiries" : "Website",
  };
  // Values without an exact supported structured representation remain in the summary.
  const put = (field: keyof typeof schema.fields, value: string | number | undefined, max?: number) => {
    if (value === undefined || value === "") return;
    const definition = schema.fields[field];
    if (!definition.createable || (typeof value === "string" && (max ?? definition.length) > 0 && value.length > (max ?? definition.length))) {
      warnings.push(`${field}:summary-only`); return;
    }
    fields[field] = value;
  };
  const pick = (field: keyof typeof choices, value: string) => {
    if (choices[field].includes(value) && !["Banquet Location", "Event Type", "Services"].includes(value)) fields[field] = value;
    else warnings.push(`${field}:summary-only`);
  };
  put("Email", enquiry.email); put("Phone", enquiry.phone); put("Hotel__c", context.pageUrl);
  for (const [from, to] of Object.entries({ utm_source: "utm_sources__c", utm_medium: "utm_mediums__c",
    utm_campaign: "utm_campaigns__c", utm_term: "utm_terms__c", utm_content: "utm_contents__c" }) as
    [keyof typeof campaign, keyof typeof schema.fields][]) put(to, campaign[from]);
  switch (enquiry.kind) {
    case "hotel":
      put("Check_in_Date__c", enquiry.checkIn); put("Check_out_Date__c", enquiry.checkOut);
      put("No_of_Adult__c", enquiry.adults); put("No_of_Child__c", enquiry.children); break;
    case "apartment":
      put("Check_in_Date__c", enquiry.checkIn);
      pick("Duration__c", enquiry.duration === "12-plus-months" ? "12+ month" : `${enquiry.duration.split("-")[0]} month`);
      warnings.push("Check_in_Date__c:existing-flow-copies-to-event-date"); break;
    case "contact":
      pick("What_is_Your_Query_About__c", { hotels: "Hotels", "service-apartments": "Service Apartments",
        banquets: "Banquets", "meeting-rooms": "Meeting Rooms", others: "Others" }[enquiry.service]!); break;
    case "partner": case "managed-housing":
      if (enquiry.kind === "managed-housing" && enquiry.version === "company-housing-v1") {
        // Do not turn residents into adults, units into attendees, or a duration range into a guessed picklist.
        put("Check_in_Date__c", enquiry.start); put("Location__c", enquiry.city, 80);
        warnings.push("company-housing:expanded-fields-in-summary", "company-housing:legacy-hotel-record-type");
      } else {
        pick("Type__c", { hotel: "Hotel", suites: "Suites", apartment: "Apartment" }[enquiry.service]!);
      }
      break;
    case "restaurant":
      put("Booking_Date__c", enquiry.bookingDate);
      warnings.push("Booking_Date__c:existing-flow-copies-to-follow-up-date"); break;
    case "banquet": case "banquets-landing":
      put("Event_Date__c", enquiry.eventDate); put("Event_Type__c", enquiry.eventType);
      put("Location__c", enquiry.location, 80);
      pick("Banquets_Location__c", enquiry.location);
      pick("Event_Type_Banquet__c", enquiry.eventType);
      if (enquiry.kind === "banquet") put("Number_of_Attendees__c", enquiry.attendees);
      break;
  }
  fields.Description = `${summaryPrefix}\nReference: ${context.reference}\nPayload-SHA256: ${fingerprint}\n\n` +
    (warnings.length ? `Mapping notes: ${warnings.join(", ")}\n\n` : "") + JSON.stringify(source, null, 2);
  if (fields.Description.length > schema.fields.Description.length) throw new Error("Salesforce summary exceeds its verified limit");
  return { contract: SALESFORCE_MAPPING_VERSION, instanceUrl: SALESFORCE_STAGING.instance,
    apiVersion: SALESFORCE_STAGING.apiVersion, reference: context.reference, submittedAt: source.context.submittedAt,
    fingerprint, warnings, fields };
}

function label(value: string, limit: number, field: string, warnings: string[]) {
  if (value.length <= limit) return value;
  warnings.push(`${field}:abbreviated-full-value-in-summary`);
  const suffix = "… [full in comments]";
  let shortened = "";
  for (const { segment: character } of new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(value)) {
    if ((shortened + character + suffix).length > limit) break;
    shortened += character;
  }
  return shortened.trimEnd() + suffix;
}

/** Validate the fixed create contract before any provider request or reconciliation. */
export function assertSalesforceLeadDraft(draft: SalesforceLeadDraft) {
  try {
    if (draft.contract !== SALESFORCE_MAPPING_VERSION || draft.instanceUrl !== SALESFORCE_STAGING.instance ||
      draft.apiVersion !== SALESFORCE_STAGING.apiVersion || !referencePattern.test(draft.reference) ||
      !/^[a-f0-9]{64}$/.test(draft.fingerprint) || !Number.isFinite(Date.parse(draft.submittedAt)) ||
      typeof draft.fields.Description !== "string") throw new Error();
    const source: unknown = JSON.parse(draft.fields.Description.slice(draft.fields.Description.indexOf("{")));
    if (!object(source) || !object(source.context)) throw new Error();
    const saved = source.context;
    const keys = ["reference", "submittedAt", "pageUrl", "locale", "propertyId", "propertyName", "venueId", "venueName",
      "privacyNoticeVersion", "noticeAcknowledgedAt"] as const;
    if (!keys.every(key => typeof saved[key] === "string") || !object(saved.campaign)) throw new Error();
    const expected = prepareSalesforceLead(source.enquiry, {
      reference: saved.reference as string, submittedAt: new Date(saved.submittedAt as string), pageUrl: saved.pageUrl as string,
      locale: saved.locale as "en" | "ja", propertyId: saved.propertyId as string, propertyName: saved.propertyName as string,
      venueId: saved.venueId as string, venueName: saved.venueName as string,
      privacyNoticeVersion: (saved.privacyNoticeVersion as string) || undefined,
      noticeAcknowledgedAt: saved.noticeAcknowledgedAt ? new Date(saved.noticeAcknowledgedAt as string) : undefined,
      campaign: saved.campaign,
    });
    if (draft.reference !== expected.reference || draft.submittedAt !== expected.submittedAt || draft.fingerprint !== expected.fingerprint ||
      JSON.stringify(draft.warnings) !== JSON.stringify(expected.warnings) ||
      Object.keys(draft.fields).length !== Object.keys(expected.fields).length ||
      !Object.entries(expected.fields).every(([name, value]) => draft.fields[name] === value)) throw new Error();
  } catch {
    // Parser/provider details and guest values never belong in a validation error.
    throw new Error("Invalid Salesforce staging draft");
  }
}

function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** A new permission, field limit or dependent picklist requires review before writing. */
export function salesforceMappingMetadataMatches(mapping: {
  leadCreateable: boolean;
  requiredFields: string[];
  fields: { name: string; available: boolean; type?: string | null; length?: number | null; createable?: boolean; required?: boolean }[];
  downstreamFields: { name: string; available: boolean; length?: number | null }[];
  recordTypePicklists: Record<string, Record<string, { controllerValues?: unknown; values: { value?: unknown; validFor?: unknown }[] }>>;
}) {
  const fieldsMatch = Object.entries(schema.fields).every(([name, expected]) => {
    const actual = mapping.fields.find(field => field.name === name);
    return actual?.available && actual.createable && actual.type === expected.type && actual.required === expected.required &&
      typeof actual.length === "number" && actual.length >= expected.length;
  });
  const boundsMatch = Object.entries({ Full_Name__c: 40, Name: 80, Company__c: 50, Comments__c: 32000, Mobile__c: 40, Location__c: 80 })
    .every(([name, minimum]) => {
      const field = mapping.downstreamFields.find(field => field.name === name);
      return field?.available && typeof field.length === "number" && field.length >= minimum;
    });
  const choicesMatch = Object.entries(schema.picklists).every(([group, expected]) => Object.entries(expected).every(([name, values]) => {
    const actual = mapping.recordTypePicklists[group]?.[name];
    return actual && actual.controllerValues !== null && typeof actual.controllerValues === "object" &&
      Object.keys(actual.controllerValues).length === 0 && values.every(value => actual.values.some(choice =>
        choice.value === value && Array.isArray(choice.validFor) && choice.validFor.length === 0));
  }));
  const requiredMatch = mapping.requiredFields.every(name => ["LastName", "Company"].includes(name));
  return Boolean(mapping.leadCreateable && requiredMatch && fieldsMatch && boundsMatch && choicesMatch);
}
