import type { Enquiry } from "./enquiry.ts";

/**
 * Column order observed in the existing lead tracker, not approved delivery routing.
 * These rows are never written by this module. Contact Us has two observed destinations.
 */
export type ObservedSheetRow = {
  sheetId: number;
  sheetTitle: string;
  values: (string | number)[];
  needsRoutingDecision?: true;
};

type Context = {
  submittedAt: Date;
  pageUrl: string;
  utmSource?: string;
  utmCampaign?: string;
};

export function buildObservedSheetRows(enquiry: Enquiry, context: Context): ObservedSheetRow[] {
  const date = context.submittedAt.toISOString();
  const { fullName, email, phone } = enquiry;
  const base = [date, fullName, email, phone];
  const page = context.pageUrl;

  switch (enquiry.kind) {
    case "hotel":
      return [row(651715201, "Hotels Enquiries", [
        ...base, enquiry.checkIn, enquiry.checkOut, enquiry.adults,
        enquiry.children, enquiry.message, page,
      ])];
    case "apartment":
      return [row(386089327, "Service Apartments Enquiries", [
        ...base, enquiry.duration, enquiry.checkIn, enquiry.message, page,
      ])];
    case "banquet":
      return [row(816057040, "Banquet Enquiries", [
        ...base, enquiry.location, enquiry.attendees, enquiry.eventDate,
        enquiry.eventType, enquiry.details, page,
      ])];
    case "restaurant":
      return [row(234681113, "Restaurant Enquiries", [
        ...base, enquiry.bookingDate, enquiry.query, page,
      ])];
    case "contact":
      return [
        row(659348363, "Contact Us Enquiries", [
          ...base, enquiry.service, enquiry.query, page,
        ]),
        {
          ...row(180584958, "Copy of Contact Us Enquiries", [
            ...base, enquiry.service, enquiry.query, page,
            context.utmSource ?? "", context.utmCampaign ?? "",
          ]),
          needsRoutingDecision: true,
        },
      ];
    case "partner":
      return [row(12253718, "Partner With Us Enquiries", [
        ...base, enquiry.service, enquiry.message, page,
      ])];
    case "managed-housing":
      return [row(146539346, "Managed Housing Enquiries", [
        ...base, enquiry.service, enquiry.message, page,
      ])];
    case "banquets-landing":
      // This worksheet places Phone before Email, unlike the other eight rows.
      return [row(931153094, "Banquets and Lawns Page", [
        date, fullName, phone, email, enquiry.eventDate,
        enquiry.eventType, enquiry.location, enquiry.details, page,
      ])];
  }
}

function row(sheetId: number, sheetTitle: string, values: (string | number)[]): ObservedSheetRow {
  return { sheetId, sheetTitle, values };
}
