import type { Metadata } from "next";
import { getPropertyListingsContent } from "@/content/property-listings";
import { hotelCities } from "@/content/property-cities";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { resolveDesignReview } from "@/design-review";
import { resolvePropertyCity } from "../_components/PropertyListings";
import { HotelListings } from "./HotelListings";

type HotelsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{
    city?: string | string[];
    design?: string | string[];
  }>;
};

export async function generateMetadata({
  params,
}: HotelsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: getPropertyListingsContent(locale).hotels.metadata,
    path: "/hotels/",
  });
}

export default async function HotelsPage({
  params,
  searchParams,
}: HotelsPageProps) {
  const { locale } = await params;
  const query = await searchParams;
  const activeCity = resolvePropertyCity(hotelCities, query.city);
  const review = resolveDesignReview(query.design);

  return (
    <HotelListings
      activeCity={activeCity}
      design={review.design}
      locale={locale}
    />
  );
}
