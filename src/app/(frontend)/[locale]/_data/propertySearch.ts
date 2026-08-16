import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import type { PropertyListing } from "../_components/PropertyListings";
import { localizePropertyListings } from "../_components/PropertyListings";
import { hotels } from "../hotels/data";
import { serviceApartments } from "../service-apartments/data";

export const stayLengthOptions = [
  "1-day",
  "one-month",
  "one-month-2",
  "10-days",
  "2-3-days",
  "4-5-days",
] as const;

export type StayLength = (typeof stayLengthOptions)[number];

export const propertySearchLocationParam = "field[ap_locations]";
export const propertySearchStayLengthParam = "field[ap_how-many-days]";
export const propertySearchPostTypeParam = "post_type";

export type PropertySearchListing = PropertyListing & {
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
  listings: readonly PropertyListing[],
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

export const propertySearchLocations = Array.from(
  new Set(
    [...hotels, ...serviceApartments].map(({ city }) => city),
  ),
).sort((left, right) => left.localeCompare(right));

const stayLengths = new Set<StayLength>(stayLengthOptions);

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

export function getPropertySearchResults(
  { location, stayLength }: PropertySearchFilters,
  locale: Locale,
) {
  const content = getPropertyListingsContent(locale);
  const localizedHotels = localizePropertyListings(
    hotels,
    content.hotels.listings,
  );
  const localizedApartments = localizePropertyListings(
    serviceApartments,
    content.serviceApartments.listings,
  );

  // Preserve the public search order until Payload provides an explicit sort value.
  const listings: readonly PropertySearchListing[] = [
    ...createSearchListings(localizedHotels.slice(0, 11), "hotel"),
    ...createSearchListings(
      localizedApartments.slice(0, 3),
      "service-apartment",
    ),
    ...createSearchListings(localizedHotels.slice(11, 13), "hotel"),
    ...createSearchListings(localizedApartments.slice(3), "service-apartment"),
    ...createSearchListings(localizedHotels.slice(13), "hotel"),
  ];

  return listings.filter((property) => {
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
