import type { Metadata } from "next";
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
      ? getGurugramDestinationContent(locale).metadata
      : getEventLocationsContent(locale).locations.gurugram.metadata;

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
  const content = getEventLocationsContent(locale);
  const location = content.locations.gurugram;

  if (resolveDesignReview(query.design).design === "new") {
    const [eventGroups, listings] = await Promise.all([
      resolveEventLocationGroups(locale, location),
      getPropertySearchResults({ location: "Gurugram" }, locale),
    ]);

    return (
      <GurugramDestinationPageNew
        content={getGurugramDestinationContent(locale)}
        eventGroups={eventGroups}
        events={content}
        listings={listings}
        listingsContent={getPropertyListingsContent(locale)}
        locale={locale}
        searchContent={getPropertySearchContent(locale)}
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
