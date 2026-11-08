import { hotelCities } from "@/content/property-cities";
import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { getPublicPropertySlugs } from "@/i18n/public-property-routes";

import "../../_components/property/property-new.css";
import { resolvePropertyCity } from "@/content/property-cities";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { HotelListings } from "../HotelListings";

export async function generateStaticParams() {
  return [
    ...(await getPublicPropertySlugs("hotel")).map((slug) => ({ slug })),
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
    metadata: (await getPropertyListingsContent(locale)).hotels.cityMetadata[
      city
    ],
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
