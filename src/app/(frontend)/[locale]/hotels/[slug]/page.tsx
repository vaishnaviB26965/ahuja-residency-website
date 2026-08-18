import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { resolvePropertyCity } from "../../_components/PropertyListings";
import { getPropertyParams } from "../../_data/propertyContent";
import { hotelCities } from "../data";
import { HotelListings } from "../HotelListings";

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
  const city = resolvePropertyCity(hotelCities, slug);

  if (!city) {
    return getPropertyMetadata(locale, slug, "hotel");
  }

  return getLocalizedPageMetadata({
    locale,
    metadata: getPropertyListingsContent(locale).hotels.cityMetadata[city],
    path: `/hotels/${slug}/`,
  });
}

export default async function HotelPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const city = resolvePropertyCity(hotelCities, slug);

  return city ? (
    <HotelListings activeCity={city} locale={locale} />
  ) : (
    <PropertyPage locale={locale} slug={slug} propertyType="hotel" />
  );
}
