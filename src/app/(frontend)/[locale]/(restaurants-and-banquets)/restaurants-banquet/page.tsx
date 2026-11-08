import { getRestaurantsBanquetContent } from "@/content/restaurants-banquet";
import { getVenueCapacityContent } from "@/content/venue-capacity";
import type { Metadata } from "next";

import { queryVenues } from "@/cms/queries/venues";
import { indexVenues } from "@/cms/venue-data";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { EventsPageNew } from "./_components/EventsPageNew";

type RestaurantsBanquetPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: RestaurantsBanquetPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getRestaurantsBanquetContent(locale)).metadata,
    path: "/restaurants-banquet/",
  });
}

export default async function RestaurantsBanquetsPage({
  params,
}: RestaurantsBanquetPageProps) {
  const { locale } = await params;
  const content = await getRestaurantsBanquetContent(locale);

  const capacityContent = await getVenueCapacityContent(locale);
  const venueIndex = indexVenues(
    await queryVenues(
      locale,
      capacityContent.rows.map(({ venueKey }) => venueKey),
    ),
  );
  return (
    <EventsPageNew
      capacityContent={{
        ...capacityContent,
        rows: capacityContent.rows.filter(({ venueKey }) =>
          venueIndex.has(venueKey),
        ),
      }}
      content={content}
      locale={locale}
    />
  );
}
