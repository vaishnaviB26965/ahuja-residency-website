import type { Metadata } from "next";
import { getPropertyPageData } from "@/app/(frontend)/[locale]/_data/propertyPageData";
import { getPropertySearchResults } from "@/app/(frontend)/[locale]/_data/propertySearch";
import { getGurugramDestinationContent } from "@/content/destination-gurugram";
import { getEventLocationsContent } from "@/content/event-locations";
import { getPropertyListingsContent } from "@/content/property-listings";
import { getPropertySearchContent } from "@/content/property-search";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import {
  EventLocationPage,
  resolveEventLocationGroups,
} from "../_components/EventLocationPage";
import { GurugramDestinationPageNew } from "./_components/GurugramDestinationPageNew";

type GurugramPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

const featuredSides = ["right", "left", "right", "right", "left"] as const;

export async function generateMetadata({
  params,
  searchParams,
}: GurugramPageProps): Promise<Metadata> {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const metadata =
    resolveDesignReview(query.design).design === "new"
      ? (await getGurugramDestinationContent(locale)).metadata
      : (await getEventLocationsContent(locale)).locations.gurugram.metadata;

  return getLocalizedPageMetadata({
    locale,
    metadata,
    path: "/gurugram/",
  });
}

export default async function GurugramPage({
  params,
  searchParams,
}: GurugramPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getEventLocationsContent(locale));
  const location = content.locations.gurugram;

  if (resolveDesignReview(query.design).design === "new") {
    const [eventGroups, listings, mayfieldPage] = await Promise.all([
      resolveEventLocationGroups(locale, location),
      getPropertySearchResults({ location: "Gurugram" }, locale),
      getPropertyPageData(locale, "ahuja-residency-mayfield-garden", "hotel"),
    ]);

    return (
      <GurugramDestinationPageNew
        content={(await getGurugramDestinationContent(locale))}
        eventGroups={eventGroups}
        heroImage={mayfieldPage?.property.heroImages[0]?.url}
        events={content}
        listings={listings}
        listingsContent={(await getPropertyListingsContent(locale))}
        locale={locale}
        searchContent={(await getPropertySearchContent(locale))}
      />
    );
  }

  return (
    <EventLocationPage
      contact={content.contact}
      exploreLabel={content.exploreLabel}
      featuredSides={featuredSides}
      locale={locale}
      location={location}
    />
  );
}
