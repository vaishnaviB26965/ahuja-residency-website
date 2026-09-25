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
export type PropertyListing<City extends string = string> = {
  accessibleName?: string;
  city: City;
  homepageImage?: string;
  redesignHomepageImage?: string;
  image: string;
  slug: string;
  summary?: string;
  redesignSummary?: string;
  redesignListingImage?: string;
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

export function getPropertyCityLabel(
  cities: PropertyCityLabels,
  city: string,
) {
  if (!Object.hasOwn(cities, city)) {
    throw new Error(`Localized property city not found: ${city}`);
  }

  return cities[city as keyof PropertyCityLabels];
}
