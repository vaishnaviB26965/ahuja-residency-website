import type { Metadata } from "next";
import { getPropertyListingsContent } from "@/content/property-listings";
import { hotelCities } from "@/content/property-cities";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { resolvePropertyCity } from "../_components/PropertyListings";
import { HotelListings } from "./HotelListings";

type HotelsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ city?: string | string[] }>;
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
  const activeCity = resolvePropertyCity(
    hotelCities,
    (await searchParams).city,
  );
  return <HotelListings activeCity={activeCity} locale={locale} />;
}
