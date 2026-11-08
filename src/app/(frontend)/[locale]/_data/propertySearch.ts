import type { Locale } from "@/i18n/locales";
import type { PropertyListing } from "@/content/property-listings";
import type {
  PropertySearchFilters,
  StayLength,
} from "@/property-search-filters";
import { getPropertyListings } from "./propertyListings";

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
  const hrefBase = propertyType === "hotel" ? "/hotels" : "/service-apartments";

  return listings.map((listing) => ({
    ...listing,
    href: `${hrefBase}/${listing.slug}/`,
    propertyType,
  }));
}

export async function getPropertySearchResults(
  { location, propertyType, stayLength, dates }: PropertySearchFilters,
  locale: Locale,
) {
  const [localizedHotels, localizedApartments] = await Promise.all([
    getPropertyListings(locale, "hotel"),
    getPropertyListings(locale, "service-apartment"),
  ]);

  // Keep the existing hotel/apartment bands when hotels are unpublished.
  const listings: readonly PropertySearchListing[] = [
    ...createSearchListings(
      localizedHotels.filter(({ sortOrder }) => sortOrder <= 11),
      "hotel",
    ),
    ...createSearchListings(
      localizedApartments.slice(0, 3),
      "service-apartment",
    ),
    ...createSearchListings(
      localizedHotels.filter(
        ({ sortOrder }) => sortOrder > 11 && sortOrder <= 13,
      ),
      "hotel",
    ),
    ...createSearchListings(localizedApartments.slice(3), "service-apartment"),
    ...createSearchListings(
      localizedHotels.filter(({ sortOrder }) => sortOrder > 13),
      "hotel",
    ),
  ];

  return listings.filter((property) => {
    const matchesLocation = !location || property.city === location;
    const matchesPropertyType =
      !propertyType || property.propertyType === propertyType;
    const matchesStayLength =
      !stayLength ||
      (hotelStayLengths.has(stayLength)
        ? property.propertyType === "hotel"
        : property.propertyType === "service-apartment");

    const matchesDates =
      !dates ||
      (dates.nights >= 30
        ? property.propertyType === "service-apartment"
        : property.propertyType === "hotel");
    return (
      matchesLocation &&
      matchesPropertyType &&
      matchesStayLength &&
      matchesDates
    );
  });
}
