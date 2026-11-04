import type { Enquiry } from "./enquiry.ts";
import type { Property, Venue } from "../payload-types.ts";

export const venueEnquiryPages = {
  "/asagao": "asagao",
  "/cafe-breeze": "cafe-breeze",
  "/banquets": "banquets",
} as const;

/** Read the same published page references used to present the guest's choices. */
export function venueKeysForPage(path: keyof typeof venueEnquiryPages, page: Record<string, unknown>): string[] {
  if (page._status !== "published") return [];
  if (path === "/asagao") {
    const hero = page.hero as { venueKey?: string } | undefined;
    return hero?.venueKey ? [hero.venueKey] : [];
  }
  const references = path === "/banquets" ? page.venues : (page.locationPanel as { locations?: unknown } | undefined)?.locations;
  return Array.isArray(references) ? references.flatMap(row => typeof row?.venueKey === "string" ? [row.venueKey] : []) : [];
}

const crmLocations: Record<string, string> = {
  "klj-oasis-banquet": "Oasis Banquet Hall, AR Suites, KLJ Square (Sector 83, Gurugram)",
  "klj-lawns": "KLJ, Lawns, AR Suites, KLJ Square (Sector 83, Gurugram)",
  "air-oasis-banquet": "Oasis Banquet Hall, AIR by Ahuja Residences (Sector 25, Gurugram)",
  "mayfield-oasis-banquet": "Oasis Banquet Hall, Ahuja Residency Mayfield Garden (Sector 51, Gurugram)",
};

/** Client selections never supply trusted venue/property names or CRM picklist values. */
export function resolvePublishedVenueContext(path: keyof typeof venueEnquiryPages, enquiry: Enquiry, key: unknown,
  page: Record<string, unknown>, venue: Venue | undefined) {
  if (typeof key !== "string" || !venueKeysForPage(path, page).includes(key) || !venue ||
    venue.key !== key || venue._status !== "published" || typeof venue.property !== "object" || !venue.property) return undefined;
  const property: Property = venue.property;
  if (property._status !== "published" || (path === "/banquets" ? venue.venueType !== "banquet" : venue.venueType !== "restaurant") ||
    (enquiry.kind !== "restaurant" && enquiry.kind !== "banquet") ||
    (path === "/banquets" && enquiry.kind !== "banquet") ||
    (enquiry.kind === "banquet" && enquiry.location !== key)) return undefined;
  return { propertyId: String(property.id), propertyName: property.name, venueId: String(venue.id), venueName: venue.name,
    ...(enquiry.kind === "banquet" ? { canonicalLocation: crmLocations[key] ?? `${venue.name} — ${property.name}` } : {}) };
}
