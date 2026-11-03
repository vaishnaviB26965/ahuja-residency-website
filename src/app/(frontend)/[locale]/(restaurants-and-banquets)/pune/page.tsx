import type { Metadata } from "next";
import { getEventLocationsContent } from "@/content/event-locations";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { EventLocationPage } from "../_components/EventLocationPage";

type PunePageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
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

export default async function PunePage({
  params,
  searchParams,
}: PunePageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getEventLocationsContent(locale));
  const review = resolveDesignReview(query.design);

  return (
    <EventLocationPage
      contact={content.contact}
      design={review.enabled ? review.design : undefined}
      exploreLabel={content.exploreLabel}
      featuredSides={["left"]}
      locale={locale}
      location={content.locations.pune}
    />
  );
}
