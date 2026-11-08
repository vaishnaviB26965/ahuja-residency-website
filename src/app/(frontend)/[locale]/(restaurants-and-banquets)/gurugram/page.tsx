import { getPropertyPageData } from "@/app/(frontend)/[locale]/_data/propertyPageData";
import { getPropertySearchResults } from "@/app/(frontend)/[locale]/_data/propertySearch";
import { getGurugramDestinationContent } from "@/content/destination-gurugram";
import { getEventLocationsContent } from "@/content/event-locations";
import { getPropertyListingsContent } from "@/content/property-listings";
import { getPropertySearchContent } from "@/content/property-search";
import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { resolveEventLocationGroups } from "../_components/EventLocationPage";
import { GurugramDestinationPageNew } from "./_components/GurugramDestinationPageNew";

type GurugramPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: GurugramPageProps): Promise<Metadata> {
  const { locale } = await params;
  const metadata = (await getGurugramDestinationContent(locale)).metadata;

  return getLocalizedPageMetadata({
    locale,
    metadata,
    path: "/gurugram/",
  });
}

export default async function GurugramPage({ params }: GurugramPageProps) {
  const { locale } = await params;
  const content = await getEventLocationsContent(locale);
  const location = content.locations.gurugram;

  const [eventGroups, listings, mayfieldPage] = await Promise.all([
    resolveEventLocationGroups(locale, location),
    getPropertySearchResults({ location: "Gurugram" }, locale),
    getPropertyPageData(locale, "ahuja-residency-mayfield-garden", "hotel"),
  ]);
  return (
    <GurugramDestinationPageNew
      content={await getGurugramDestinationContent(locale)}
      eventGroups={eventGroups}
      heroImage={mayfieldPage?.property.heroImages[0]?.url}
      events={content}
      listings={listings}
      listingsContent={await getPropertyListingsContent(locale)}
      locale={locale}
      searchContent={await getPropertySearchContent(locale)}
    />
  );
}
