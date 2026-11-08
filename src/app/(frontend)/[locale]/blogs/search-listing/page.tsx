import { resolvePropertySearchFilters } from "@/property-search-filters";
import { getHomeContent } from "@/content/home";
import {
  getPropertyCityLabel,
  getPropertyListingsContent,
} from "@/content/property-listings";
import { getPropertySearchContent } from "@/content/property-search";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { getPropertySearchResults } from "../../_data/propertySearch";
import { AllStaysPageNew } from "./_components/AllStaysPageNew";

type SearchPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  params,
}: SearchPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: {
      ...(await getPropertySearchContent(locale)).metadata,
      robots: { follow: false, index: false },
    },
    path: "/blogs/search-listing/",
  });
}

export default async function SearchPage({
  params,
  searchParams,
}: SearchPageProps) {
  const { locale } = await params;
  const query = await searchParams;
  const content = await getPropertySearchContent(locale);
  const listingsContent = await getPropertyListingsContent(locale);
  const filters = resolvePropertySearchFilters(query);

  const [results, t] = await Promise.all([
    getPropertySearchResults(filters, locale),
    getTranslations({ locale, namespace: "propertyListings" }),
  ]);
  const locationLabel = filters.location
    ? getPropertyCityLabel(listingsContent.cities, filters.location)
    : undefined;

  return (
    <AllStaysPageNew
      content={content}

      filters={filters}
      heading={t("staysHeading", {
        count: results.length,
        location: locationLabel ? t("location", { city: locationLabel }) : "",
      })}
      listingsContent={listingsContent}
      locale={locale}
      results={results}
      searchContent={(await getHomeContent(locale)).introduction.search}
    />
  );
}
