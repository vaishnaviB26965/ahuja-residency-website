import type { Metadata } from "next";
import { getEventLocationsContent } from "@/content/event-locations";
import type { Locale } from "@/i18n/locales";
import { EventLocationPage } from "../_components/EventLocationPage";

type PunePageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: PunePageProps): Promise<Metadata> {
  const { locale } = await params;

  return getEventLocationsContent(locale).locations.pune.metadata;
}

export default async function PunePage({ params }: PunePageProps) {
  const { locale } = await params;
  const content = getEventLocationsContent(locale);

  return (
    <EventLocationPage
      contact={content.contact}
      exploreLabel={content.exploreLabel}
      featuredSides={["left"]}
      location={content.locations.pune}
    />
  );
}
