import type { Metadata } from "next";
import { getPropertyArchivesContent } from "@/content/property-archives";
import type { Locale } from "@/i18n/locales";
import { resolveArchiveCity } from "../_components/PropertyArchive";
import { hotelCities } from "./data";
import { HotelArchive } from "./HotelArchive";

type HotelsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ city?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: HotelsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getPropertyArchivesContent(locale).hotels.metadata;
}

export default async function HotelsPage({
  params,
  searchParams,
}: HotelsPageProps) {
  const { locale } = await params;
  const activeCity = resolveArchiveCity(
    hotelCities,
    (await searchParams).city,
  );
  return <HotelArchive activeCity={activeCity} locale={locale} />;
}
