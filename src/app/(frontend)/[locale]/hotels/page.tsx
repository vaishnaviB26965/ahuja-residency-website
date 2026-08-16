import type { Metadata } from "next";
import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { resolvePropertyCity } from "../_components/PropertyListings";
import { hotelCities } from "./data";
import { HotelListings } from "./HotelListings";

type HotelsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ city?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: HotelsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getPropertyListingsContent(locale).hotels.metadata;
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
