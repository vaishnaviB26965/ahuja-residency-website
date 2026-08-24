import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type PropertyListingsContent = LocalizedShape<typeof englishContent>;
export type PropertyCityLabels = PropertyListingsContent["cities"];
export type PropertyListingSource<City extends string = string> = {
  city: City;
  image: string;
  slug: string;
  sortOrder?: number;
};
export type PropertyListing<City extends string = string> =
  PropertyListingSource<City> & {
    accessibleName?: string;
    homepageImage?: string;
    title: string;
  };

type PropertyListingCopy = {
  accessibleName?: string;
  title: string;
};

const japaneseContent: PropertyListingsContent = japaneseContentJson;
const contentByLocale: LocalizedContent<PropertyListingsContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getPropertyListingsContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}

export function localizePropertyListings<
  Listing extends PropertyListingSource,
>(
  listings: readonly Listing[],
  copyBySlug: Readonly<Record<string, PropertyListingCopy>>,
) {
  return listings.map((listing) => {
    const copy = copyBySlug[listing.slug];

    if (!copy) {
      throw new Error(`Localized property listing not found: ${listing.slug}`);
    }

    return { ...listing, ...copy };
  });
}

export function getPropertyCityLabel(
  cities: PropertyCityLabels,
  city: string,
) {
  if (!Object.hasOwn(cities, city)) {
    throw new Error(`Localized property city not found: ${city}`);
  }

  return cities[city as keyof PropertyCityLabels];
}
