import type { EnquiryKind } from "./enquiry.ts";

const subjects: Record<EnquiryKind, string> = {
  hotel: "Hotel enquiry",
  apartment: "Serviced Apartment enquiry",
  contact: "General enquiry",
  "managed-housing": "Managed Housing enquiry",
  partner: "Partnership enquiry",
  restaurant: "Restaurant enquiry",
  banquet: "Banquet enquiry",
  "banquets-landing": "Banquet proposal enquiry",
};

/** Fixed staff copy; the full receipt reference remains in the message body. */
export function staffMailSubject(kind: EnquiryKind) {
  return `Ahuja Residences — ${subjects[kind]}`;
}
