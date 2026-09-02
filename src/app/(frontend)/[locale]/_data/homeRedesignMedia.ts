import "server-only";

import type { PropertyListing } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { queryVenues } from "@/cms/queries/venues";
import {
  getVenueImage,
  indexVenues,
  type PublicVenue,
} from "@/cms/venue-data";
import { getPropertyPageData } from "./propertyPageData";

import { getPropertyListings } from "./propertyListings";

const airPropertySlug = "air-by-ahuja-residences";
const mayfieldPropertySlug = "ahuja-residency-mayfield-garden";
const stayTypeHotelSlug = "ahuja-residency-sunder-nagar";
const stayTypeApartmentSlug = "shanti-niketan";
const diningVenueKey = "air-cafe-breeze";
const meetingVenueKey = "air-aura-meeting-room";

export type HomeRedesignMedia = {
  hero: string;
  journeys: readonly [
    { alt: string; url: string },
    { alt: string; url: string },
  ];
  managedHousing: string;
  stayTypes: readonly [string, string];
};

function requireMedia<T>(media: T | undefined, role: string): T {
  if (media === undefined) {
    throw new Error(`Missing published CMS media for homepage ${role}`);
  }

  return media;
}

function getListingImage(listing?: PropertyListing) {
  return listing ? (listing.homepageImage ?? listing.image) : undefined;
}

function getOptionalVenueImage(
  venue: PublicVenue | undefined,
  imageKey: string,
) {
  return venue ? getVenueImage(venue, imageKey) : undefined;
}

export async function getHomeRedesignMedia(
  locale: Locale,
): Promise<HomeRedesignMedia> {
  const [hotels, apartments, venues, mayfieldPage] = await Promise.all([
    getPropertyListings(locale, "hotel"),
    getPropertyListings(locale, "service-apartment"),
    queryVenues(locale, [diningVenueKey, meetingVenueKey]),
    getPropertyPageData(locale, mayfieldPropertySlug, "hotel"),
  ]);
  const venueIndex = indexVenues(venues);
  const air = hotels.find(({ slug }) => slug === airPropertySlug);
  const stayTypeHotel = hotels.find(
    ({ slug }) => slug === stayTypeHotelSlug,
  );
  const stayTypeApartment = apartments.find(
    ({ slug }) => slug === stayTypeApartmentSlug,
  );

  return {
    hero: requireMedia(
      getListingImage(air),
      "hero image from AIR by Ahuja Residences",
    ),
    journeys: [
      requireMedia(
        getOptionalVenueImage(venueIndex.get(diningVenueKey), "food-card"),
        "dining image from Café Breeze",
      ),
      requireMedia(
        getOptionalVenueImage(
          venueIndex.get(meetingVenueKey),
          "meeting-card",
        ),
        "meeting image from Aura",
      ),
    ],
    managedHousing: requireMedia(
      mayfieldPage?.property.heroImages[0]?.url,
      "primary hero image from Mayfield Garden",
    ),
    stayTypes: [
      requireMedia(
        getListingImage(stayTypeHotel),
        "Hotel stay-type image from Ahuja Residency Sunder Nagar",
      ),
      requireMedia(
        getListingImage(stayTypeApartment),
        "Service Apartment stay-type image from Shanti Niketan",
      ),
    ],
  };
}
