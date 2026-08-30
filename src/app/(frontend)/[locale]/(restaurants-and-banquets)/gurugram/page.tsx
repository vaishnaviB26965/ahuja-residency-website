import type { Metadata } from "next";
import { getEventLocationsContent } from "@/content/event-locations";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { EventLocationPage } from "../_components/EventLocationPage";

type GurugramPageProps = {
  params: Promise<{ locale: Locale }>;
};

const featuredSides = ["right", "left", "right", "right", "left"] as const;

export async function generateMetadata({
  params,
}: GurugramPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: getEventLocationsContent(locale).locations.gurugram.metadata,
    path: "/gurugram/",
  });
}

export default async function GurugramPage({ params }: GurugramPageProps) {
  const { locale } = await params;
  const content = getEventLocationsContent(locale);

  return (
    <EventLocationPage
      contact={content.contact}
      exploreLabel={content.exploreLabel}
      featuredSides={featuredSides}
      locale={locale}
      location={content.locations.gurugram}
    />
  );
}
