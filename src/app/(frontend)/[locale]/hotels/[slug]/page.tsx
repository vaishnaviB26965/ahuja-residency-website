import { getPropertyArchivesContent } from "@/content/property-archives";
import type { Locale } from "@/i18n/locales";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { resolveArchiveCity } from "../../_components/PropertyArchive";
import { getPropertyParams } from "../../_data/propertyContent";
import { hotelCities } from "../data";
import { HotelArchive } from "../HotelArchive";

export function generateStaticParams() {
  return [
    ...getPropertyParams("hotel"),
    ...hotelCities.map((city) => ({ slug: city.toLowerCase() })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const city = resolveArchiveCity(hotelCities, slug);

  return city
    ? getPropertyArchivesContent(locale).hotels.cityMetadata[city]
    : getPropertyMetadata(slug, "hotel");
}

export default async function HotelPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const city = resolveArchiveCity(hotelCities, slug);

  return city ? (
    <HotelArchive activeCity={city} locale={locale} />
  ) : (
    <PropertyPage slug={slug} propertyType="hotel" />
  );
}
