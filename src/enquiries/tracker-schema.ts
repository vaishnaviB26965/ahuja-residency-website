import type { Enquiry } from "./enquiry.ts";

/** New-site tracker contract. This module neither selects destinations nor writes leads. */
export const TRACKER_SCHEMA_VERSION = "1";

export const TRACKER_COMMON_HEADERS = [
  "Lead reference", "Received at UTC", "Form kind", "Form version",
  "Property ID", "Property name", "Venue ID", "Venue name",
  "Source page URL", "Language", "Full name", "Email", "Phone",
  "UTM source", "UTM medium", "UTM campaign", "UTM term", "UTM content",
  "GCLID", "FBCLID", "Privacy notice version", "Notice acknowledged at UTC",
] as const;

export const TRACKER_STAFF_HEADERS = [
  "Assigned to", "Follow-up status", "Last contact at", "Next follow-up at",
  "Attempt count", "Notes", "Booking value INR", "Booking reference",
] as const;

export const TRACKER_FOLLOW_UP_STATUSES = [
  "New", "Contacted", "Qualified", "Booked", "Closed", "Spam/Duplicate",
] as const;

export const TRACKER_FORMS = {
  hotel: {
    title: "Hotels Enquiries", group: "reservations",
    fields: ["Check-in", "Check-out", "Adults", "Children", "Message"],
  },
  apartment: {
    title: "Service Apartments Enquiries", group: "corporate-housing",
    fields: ["Move-in", "Duration", "Message"],
  },
  contact: {
    title: "Contact Us Enquiries", group: "reservations",
    fields: ["Service", "Query"],
  },
  "managed-housing": {
    title: "Managed Housing Enquiries", group: "corporate-housing",
    fields: [
      "Service (legacy variant only)", "Company", "City", "Preferred area",
      "Start date", "Duration", "Residents", "Rooms or apartments", "Note",
    ],
  },
  partner: {
    title: "Partner With Us Enquiries", group: "partnerships",
    fields: ["Service", "Message"],
  },
  restaurant: {
    title: "Restaurant Enquiries", group: "dining-events",
    fields: ["Booking date", "Query"],
  },
  banquet: {
    title: "Banquet Enquiries", group: "dining-events",
    fields: ["Location", "Attendees", "Event date", "Event type", "Details"],
  },
  "banquets-landing": {
    title: "Banquets and Lawns Page", group: "dining-events",
    fields: ["Location", "Event date", "Event type", "Details"],
  },
} as const satisfies Record<Enquiry["kind"], {
  title: string;
  group: string;
  fields: readonly string[];
}>;

export type TrackerKind = keyof typeof TRACKER_FORMS;

export function getTrackerHeaders(kind: TrackerKind): string[] {
  return [...TRACKER_COMMON_HEADERS, ...TRACKER_FORMS[kind].fields, ...TRACKER_STAFF_HEADERS];
}

export function getTrackerStaffColumnIndex(kind: TrackerKind): number {
  return TRACKER_COMMON_HEADERS.length + TRACKER_FORMS[kind].fields.length;
}
