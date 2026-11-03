import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type PropertyListingsContent = PageEditorContent["property-listings"];

export function getPropertyListingsContent(locale: Locale) {
  return queryPageEditor("property-listings", locale);
}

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

export function getPropertyCityLabel(
  cities: PropertyCityLabels,
  city: string,
) {
  if (!Object.hasOwn(cities, city)) {
    throw new Error(`Localized property city not found: ${city}`);
  }

  return cities[city as keyof PropertyCityLabels];
}
