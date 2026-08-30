import type { Metadata } from "next";
import { getEventLocationsContent } from "@/content/event-locations";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { EventLocationPage } from "../_components/EventLocationPage";

type NewDelhiPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: NewDelhiPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: getEventLocationsContent(locale).locations.newDelhi.metadata,
    path: "/new-delhi/",
  });
}

export default async function NewDelhiPage({ params }: NewDelhiPageProps) {
  const { locale } = await params;
  const content = getEventLocationsContent(locale);

  return (
    <EventLocationPage
      contact={content.contact}
      exploreLabel={content.exploreLabel}
      featuredSides={["left"]}
      locale={locale}
      location={content.locations.newDelhi}
    />
  );
}
