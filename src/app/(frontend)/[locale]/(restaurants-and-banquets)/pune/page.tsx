import { getEventLocationsContent } from "@/content/event-locations";
import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { EventLocationPage } from "../_components/EventLocationPage";

type PunePageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: PunePageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getEventLocationsContent(locale)).locations.pune.metadata,
    path: "/pune/",
  });
}

export default async function PunePage({ params }: PunePageProps) {
  const { locale } = await params;
  const content = await getEventLocationsContent(locale);

  return (
    <EventLocationPage
      contact={content.contact}

      exploreLabel={content.exploreLabel}
      featuredSides={["left"]}
      locale={locale}
      location={content.locations.pune}
    />
  );
}
