import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getHomeContent } from "@/content/home";
import {
  getPropertyCityLabel,
  getPropertyListingsContent,
} from "@/content/property-listings";
import { getPropertySearchContent } from "@/content/property-search";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PropertyListingCard } from "../../_components/PropertyListings";
import {
  getPropertySearchResults,
  resolvePropertySearchFilters,
} from "../../_data/propertySearch";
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
      ...getPropertySearchContent(locale).metadata,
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
  const content = getPropertySearchContent(locale);
  const listingsContent = getPropertyListingsContent(locale);
  const filters = resolvePropertySearchFilters(query);
  const review = resolveDesignReview(query.design);
  const [results, t] = await Promise.all([
    getPropertySearchResults(filters, locale),
    getTranslations({ locale, namespace: "propertyListings" }),
  ]);
  const locationLabel = filters.location
    ? getPropertyCityLabel(listingsContent.cities, filters.location)
    : undefined;

  if (review.design === "new") {
    return (
      <AllStaysPageNew
        content={content}
        invalidDates={Boolean(query["check-in"] || query["check-out"]) && !filters.dates}
        design={review.design}
        filters={filters}
        heading={t("staysHeading", {
          count: results.length,
          location: locationLabel ? t("location", { city: locationLabel }) : "",
        })}
        listingsContent={listingsContent}
        locale={locale}
        results={results}
        searchContent={getHomeContent(locale).introduction.search}
      />
    );
  }

  return (
    <main id="main-content">
      <section aria-labelledby="search-results-title" className="pb-36">
        <h1 className="sr-only" id="search-results-title">
          {content.title}
        </h1>

        {results.length > 0 ? (
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-y-[70px] px-5 pt-[106px] sm:grid-cols-2 min-[75rem]:grid-cols-3">
            {results.map((property, index) => (
              <PropertyListingCard
                eager={index < 3}
                href={property.href}
                key={property.href}
                listing={property}
                sizes="(min-width: 75rem) 31vw, (min-width: 40rem) 44vw, 100vw"
              />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl px-5 pt-[150px] text-center">
            <div className="bg-panel-blue px-6 py-12">
              <h2 className="font-display text-2xl font-normal text-brand">
                {content.noResults.title}
              </h2>
              <p className="mt-3 text-muted">
                {content.noResults.description}
              </p>
              <Link
                className="font-display mt-6 inline-flex min-h-[46px] items-center rounded-full bg-brand px-6 text-sm text-white uppercase transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                href="/blogs/search-listing/"
              >
                {content.noResults.viewAll}
              </Link>
            </div>
          </div>
        )}

        <p className="sr-only" role="status">
          {t("status", {
            count: results.length,
            location: locationLabel
              ? t("location", { city: locationLabel })
              : "",
          })}
        </p>
      </section>
    </main>
  );
}
