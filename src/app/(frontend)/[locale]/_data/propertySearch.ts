import type { PropertyArchiveListing } from "../_components/PropertyArchive";
import { hotels } from "../hotels/data";
import { serviceApartments } from "../service-apartments/data";

export const stayLengthOptions = [
  ["1-day", "1 Day"],
  ["one-month", "1 Month"],
  ["one-month-2", "1 Month +"],
  ["10-days", "10+ Days"],
  ["2-3-days", "2-3 Days"],
  ["4-5-days", "4-5 Days"],
] as const;

export type StayLength = (typeof stayLengthOptions)[number][0];

export const propertySearchLocationParam = "field[ap_locations]";
export const propertySearchStayLengthParam = "field[ap_how-many-days]";
export const propertySearchPostTypeParam = "post_type";

export type PropertySearchListing = PropertyArchiveListing & {
  href: string;
  propertyType: "hotel" | "service-apartment";
};

const hotelStayLengths = new Set<StayLength>([
  "1-day",
  "10-days",
  "2-3-days",
  "4-5-days",
]);

function createSearchListings(
  listings: readonly PropertyArchiveListing[],
  propertyType: PropertySearchListing["propertyType"],
): PropertySearchListing[] {
  const hrefBase =
    propertyType === "hotel" ? "/hotels" : "/service-apartments";

  return listings.map((listing) => ({
    ...listing,
    href: `${hrefBase}/${listing.slug}/`,
    propertyType,
  }));
}

// Preserve the public search order until Payload provides an explicit sort value.
const propertySearchListings: readonly PropertySearchListing[] = [
  ...createSearchListings(hotels.slice(0, 11), "hotel"),
  ...createSearchListings(serviceApartments.slice(0, 3), "service-apartment"),
  ...createSearchListings(hotels.slice(11, 13), "hotel"),
  ...createSearchListings(serviceApartments.slice(3), "service-apartment"),
  ...createSearchListings(hotels.slice(13), "hotel"),
];

export const propertySearchLocations = Array.from(
  new Set(propertySearchListings.map(({ city }) => city)),
).sort((left, right) => left.localeCompare(right));

const stayLengths = new Set<StayLength>(
  stayLengthOptions.map(([value]) => value),
);

export type PropertySearchFilters = {
  location?: string;
  stayLength?: StayLength;
};

export function resolvePropertySearchFilters(
  parameters: Record<string, string | string[] | undefined>,
): PropertySearchFilters {
  const requestedLocation = firstValue(
    parameters[propertySearchLocationParam],
  )?.toLowerCase();
  const resolvedLocation = propertySearchLocations.find(
    (candidate) => candidate.toLowerCase() === requestedLocation,
  );
  const requestedStayLength = firstValue(
    parameters[propertySearchStayLengthParam],
  );
  const resolvedStayLength =
    requestedStayLength && stayLengths.has(requestedStayLength as StayLength)
      ? (requestedStayLength as StayLength)
      : undefined;

  return {
    ...(resolvedLocation ? { location: resolvedLocation } : {}),
    ...(resolvedStayLength ? { stayLength: resolvedStayLength } : {}),
  };
}

export function getPropertySearchResults({
  location,
  stayLength,
}: PropertySearchFilters) {
  return propertySearchListings.filter((property) => {
    const matchesLocation = !location || property.city === location;
    const matchesStayLength =
      !stayLength ||
      (hotelStayLengths.has(stayLength)
        ? property.propertyType === "hotel" &&
          (stayLength !== "10-days" ||
            property.slug !== "ahuja-residency-parklane")
        : property.propertyType === "service-apartment");

    return matchesLocation && matchesStayLength;
  });
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
