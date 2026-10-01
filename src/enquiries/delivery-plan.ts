import { validateEnquiry, type Enquiry } from "./enquiry.ts";
import { buildObservedSheetRows } from "./observed-sheet-rows.ts";
import { campaignParameterNames, readCampaignParameters, type CampaignParameters } from "../campaign-parameters.ts";
import { salesforceLeadUrl } from "./provider-clients.ts";

export type DeliveryContext = {
  reference: string;
  submittedAt: Date;
  /** Server-resolved canonical page, not an arbitrary client URL. */
  pageUrl: string;
  locale: "en" | "ja";
  propertyName?: string;
  campaign: CampaignParameters;
};

type FieldValue = string | number;
type LeadSource = keyof Enquiry | "message" | "query" | "checkIn" | "checkOut" |
  "adults" | "children" | "duration" | "service" | "bookingDate" | "location" |
  "attendees" | "eventDate" | "eventType" | "details" | "pageUrl" | "reference" |
  "locale" | "propertyName" | "submittedAt" | keyof CampaignParameters;

/** Supply an explicitly reviewed route for this form; there are no live defaults. */
export type EnquiryRouting = {
  sheets: { spreadsheetId: string; sheetIds: number[] } | null;
  salesforce: {
    instanceUrl: string;
    apiVersion: string;
    /** Salesforce API field name -> enquiry/context field. Unknown fields fail closed. */
    fields: Record<string, LeadSource>;
    constants: Record<string, FieldValue>;
  } | null;
  staffMail: { sender: string; to: string[]; cc: string[]; subject: string } | null;
  guestMail: { sender: string; replyTo: string[]; subject: string; text: string } | null;
};

type MailPayload = {
  sender: string; to: string[]; cc: string[]; replyTo: string[]; subject: string; text: string;
};

export type DeliveryTask =
  | { id: string; provider: "sheets"; payload: { spreadsheetId: string; range: string; values: FieldValue[] } }
  | { id: string; provider: "salesforce"; payload: { instanceUrl: string; apiVersion: string; fields: Record<string, FieldValue> } }
  | { id: "staff-email" | "guest-email"; provider: "mail"; payload: MailPayload };

/** Pure preparation: no credentials, network, storage or delivery acceptance. */
export function buildEnquiryDeliveryPlan(
  input: unknown,
  context: DeliveryContext,
  routing: EnquiryRouting,
): DeliveryTask[] {
  const parsed = validateEnquiry(input);
  if (!parsed.ok) throw new Error(`Invalid enquiry fields: ${parsed.fields.join(", ")}`);
  if (!/^[a-zA-Z0-9_-]{8,100}$/.test(context.reference)) throw new Error("Invalid enquiry reference");
  context = { ...context, campaign: readCampaignParameters(new URLSearchParams(context.campaign)) };
  const page = new URL(context.pageUrl);
  if (!/^https?:$/.test(page.protocol) || page.username || page.password || page.search || page.hash) {
    throw new Error("Enquiry page must be a canonical URL without query or fragment");
  }
  const enquiry = parsed.value;
  const tasks: DeliveryTask[] = [];

  if (routing.sheets) {
    if (!routing.sheets.spreadsheetId || !routing.sheets.sheetIds.length ||
      new Set(routing.sheets.sheetIds).size !== routing.sheets.sheetIds.length) {
      throw new Error("Invalid worksheet routing");
    }
    const rows = buildObservedSheetRows(enquiry, {
      submittedAt: context.submittedAt, pageUrl: context.pageUrl,
      utmSource: context.campaign.utm_source, utmCampaign: context.campaign.utm_campaign,
    });
    for (const sheetId of routing.sheets.sheetIds) {
      const selected = rows.find((row) => row.sheetId === sheetId);
      if (!selected) throw new Error("Worksheet does not belong to this enquiry form");
      const column = String.fromCharCode(64 + selected.values.length);
      tasks.push({ id: `sheet-${sheetId}`, provider: "sheets", payload: {
        spreadsheetId: routing.sheets.spreadsheetId,
        range: `'${selected.sheetTitle.replaceAll("'", "''")}'!A:${column}`,
        values: selected.values,
      } });
    }
  }

  if (routing.salesforce) {
    salesforceLeadUrl(routing.salesforce.instanceUrl, routing.salesforce.apiVersion);
    const source: Record<string, FieldValue> = {
      ...Object.fromEntries(campaignParameterNames.map((key) => [key, ""])),
      ...enquiry, ...context.campaign,
      reference: context.reference, pageUrl: context.pageUrl, locale: context.locale,
      submittedAt: context.submittedAt.toISOString(), propertyName: context.propertyName ?? "",
    };
    const fields: Record<string, FieldValue> = Object.assign(Object.create(null), routing.salesforce.constants);
    for (const [field, from] of Object.entries(routing.salesforce.fields)) {
      if (!Object.hasOwn(source, from) || Object.hasOwn(fields, field)) {
        throw new Error("Salesforce mapping is missing a source or overrides a constant");
      }
      fields[field] = source[from];
    }
    if (Object.keys(fields).some((field) => !/^[A-Za-z][A-Za-z0-9_]*$/.test(field)) ||
      typeof fields.LastName !== "string" || !fields.LastName.trim() ||
      typeof fields.Company !== "string" || !fields.Company.trim()) {
      throw new Error("Salesforce routing requires valid fields, LastName and Company");
    }
    tasks.push({ id: "salesforce-lead", provider: "salesforce", payload: {
      instanceUrl: routing.salesforce.instanceUrl, apiVersion: routing.salesforce.apiVersion, fields,
    } });
  }

  if (routing.staffMail) {
    const route = routing.staffMail;
    tasks.push({ id: "staff-email", provider: "mail", payload: {
      ...route, replyTo: [enquiry.email],
      subject: `${route.subject} — ${context.reference}`,
      text: buildStaffMessage(enquiry, context),
    } });
  }
  if (routing.guestMail) {
    tasks.push({ id: "guest-email", provider: "mail", payload: {
      ...routing.guestMail, to: [enquiry.email], cc: [],
    } });
  }
  for (const task of tasks) {
    if (task.provider !== "mail") continue;
    const mail = task.payload;
    const addresses = [mail.sender, ...mail.to, ...mail.cc, ...mail.replyTo];
    if (!mail.to.length || addresses.some((address) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) ||
      !mail.subject.trim() || /[\r\n\u0000-\u001f]/.test(mail.subject) || !mail.text.trim()) {
      throw new Error("Invalid email routing or copy");
    }
  }
  if (!tasks.length) throw new Error("No enquiry destinations configured");
  return tasks;
}

function buildStaffMessage(enquiry: Enquiry, context: DeliveryContext) {
  const lines = [
    `Reference: ${context.reference}`, `Submitted: ${context.submittedAt.toISOString()}`,
    `Form: ${enquiry.kind}`, `Language: ${context.locale}`, `Page: ${context.pageUrl}`,
    ...(context.propertyName ? [`Property: ${context.propertyName}`] : []),
    `Name: ${enquiry.fullName}`, `Email: ${enquiry.email}`, `Phone: ${enquiry.phone}`,
  ];
  switch (enquiry.kind) {
    case "hotel": lines.push(`Check-in: ${enquiry.checkIn}`, `Check-out: ${enquiry.checkOut}`,
      `Adults: ${enquiry.adults}`, `Children: ${enquiry.children}`, `Message: ${enquiry.message}`); break;
    case "apartment": lines.push(`Check-in: ${enquiry.checkIn}`, `Duration: ${enquiry.duration}`,
      `Message: ${enquiry.message}`); break;
    case "contact": lines.push(`Service: ${enquiry.service}`, `Query: ${enquiry.query}`); break;
    case "managed-housing": case "partner":
      lines.push(`Service: ${enquiry.service}`, `Message: ${enquiry.message}`); break;
    case "restaurant": lines.push(`Booking date: ${enquiry.bookingDate}`, `Query: ${enquiry.query}`); break;
    case "banquet": case "banquets-landing":
      lines.push(`Location: ${enquiry.location}`, `Event date: ${enquiry.eventDate}`,
        `Event type: ${enquiry.eventType}`, `Details: ${enquiry.details}`);
      if (enquiry.kind === "banquet") lines.push(`Attendees: ${enquiry.attendees}`);
      break;
  }
  for (const [key, value] of Object.entries(context.campaign)) lines.push(`${key}: ${value}`);
  return lines.join("\n");
}
