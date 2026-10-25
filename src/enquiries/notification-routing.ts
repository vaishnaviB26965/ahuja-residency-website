import type { EnquiryKind } from "./enquiry.ts";

const reservations = "reservations@ahujaresidency.com";
const namrata = "namrata.bhujel@ahujaresidency.com";
const sandeep = "sandeep@ahujaresidency.com";
const medha = "medha.tiwari@ahujaresidency.com";
const jai = "jai.nautiyal@ahujaresidency.com";
const rudra = "rudra.singh@ahujaresidency.com";
const seo = "seo@digitactix.com";

/** WordPress routing approved by Akshay on October 18, with SEM explicitly removed. */
const routes: Record<EnquiryKind, { to: readonly string[]; cc: readonly string[] }> = {
  hotel: { to: [reservations], cc: [namrata, seo] },
  contact: { to: [reservations], cc: [namrata, seo] },
  apartment: { to: [sandeep, namrata], cc: [reservations, seo] },
  "managed-housing": { to: [sandeep, namrata], cc: [seo] },
  partner: { to: [medha], cc: [namrata, seo] },
  restaurant: { to: [jai], cc: [namrata, seo] },
  banquet: { to: [jai], cc: [rudra, namrata, seo] },
  "banquets-landing": { to: [jai], cc: [rudra, namrata, seo] },
};

/** Server-selected recipients; each saved plan receives its own independent arrays. */
export function staffNotificationRecipients(kind: EnquiryKind) {
  const route = routes[kind];
  if (!route) throw new Error("Unknown staff notification route");
  return { to: [...route.to], cc: [...route.cc] };
}
