import type { Enquiry } from "./enquiry.ts";
import type { DeliveryContext } from "./delivery-plan.ts";
import { TRACKER_SCHEMA_VERSION } from "./tracker-schema.ts";

/** Only validated enquiries and server-resolved context may enter the tracker. */
export function buildTrackerRow(enquiry: Enquiry, context: DeliveryContext): (string | number)[] {
  if ((context.privacyNoticeVersion !== undefined || context.noticeAcknowledgedAt !== undefined) &&
    (!context.privacyNoticeVersion?.trim() || !context.noticeAcknowledgedAt ||
    !Number.isFinite(context.noticeAcknowledgedAt.getTime()) ||
    context.noticeAcknowledgedAt > context.submittedAt)) {
    throw new Error("Tracker requires a valid privacy notice acknowledgement");
  }
  const campaign = context.campaign;
  const common = [
    context.reference, context.submittedAt.toISOString(), enquiry.kind,
    enquiry.kind === "managed-housing" && enquiry.version === "company-housing-v1" ? enquiry.version : TRACKER_SCHEMA_VERSION,
    context.propertyId ?? "", context.propertyName ?? "", context.venueId ?? "", context.venueName ?? "",
    context.pageUrl, context.locale, enquiry.fullName, enquiry.email, enquiry.phone,
    campaign.utm_source ?? "", campaign.utm_medium ?? "", campaign.utm_campaign ?? "",
    campaign.utm_term ?? "", campaign.utm_content ?? "", campaign.gclid ?? "", campaign.fbclid ?? "",
    context.privacyNoticeVersion ?? "", context.noticeAcknowledgedAt?.toISOString() ?? "",
  ];
  let fields: (string | number)[];
  switch (enquiry.kind) {
    case "hotel": fields = [enquiry.checkIn, enquiry.checkOut, enquiry.adults, enquiry.children, enquiry.message]; break;
    case "apartment": fields = [enquiry.checkIn, enquiry.duration, enquiry.message]; break;
    case "contact": fields = [enquiry.service, enquiry.query]; break;
    case "managed-housing": fields = enquiry.version === "company-housing-v1"
      ? ["", enquiry.company, enquiry.city, enquiry.area, enquiry.start, enquiry.duration, enquiry.residents, enquiry.units, enquiry.message]
      : [enquiry.service, "", "", "", "", "", "", "", enquiry.message]; break;
    case "partner": fields = [enquiry.service, enquiry.message]; break;
    case "restaurant": fields = [enquiry.bookingDate, enquiry.query]; break;
    case "banquet": fields = [enquiry.location, enquiry.attendees, enquiry.eventDate, enquiry.eventType, enquiry.details]; break;
    case "banquets-landing": fields = [enquiry.location, enquiry.eventDate, enquiry.eventType, enquiry.details]; break;
  }
  return [...common, ...fields, "", "New", "", "", "", "", "", ""];
}

export function sheetColumn(index: number): string {
  if (!Number.isInteger(index) || index < 1 || index > 18278) throw new Error("Invalid sheet column");
  let column = "";
  while (index) {
    index--;
    column = String.fromCharCode(65 + index % 26) + column;
    index = Math.floor(index / 26);
  }
  return column;
}
