import "server-only";

import type { PropertyListing } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { getPropertyPageData } from "./propertyPageData";

import { getPropertyListings } from "./propertyListings";

const airPropertySlug = "air-by-ahuja-residences";
const mayfieldPropertySlug = "ahuja-residency-mayfield-garden";
const stayTypeImages = [
  "/images/home-new/stay-type-hotels.webp",
  "/images/home-new/stay-type-serviced-apartments.webp",
] as const;

export type HomeRedesignMedia = {
  hero: string;
  journeys: readonly [string, string];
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

export async function getHomeRedesignMedia(
  locale: Locale,
): Promise<HomeRedesignMedia> {
  const [hotels, mayfieldPage] = await Promise.all([
    getPropertyListings(locale, "hotel"),
    getPropertyPageData(locale, mayfieldPropertySlug, "hotel"),
  ]);
  const air = hotels.find(({ slug }) => slug === airPropertySlug);

  return {
    hero: requireMedia(
      getListingImage(air),
      "hero image from AIR by Ahuja Residences",
    ),
    journeys: [
      "/images/redesign-editorial/home-dining.webp",
      "/images/redesign-editorial/air-boardroom.webp",
    ],
    managedHousing: requireMedia(
      mayfieldPage?.property.heroImages[0]?.url,
      "primary hero image from Mayfield Garden",
    ),
    stayTypes: stayTypeImages,
  };
}
