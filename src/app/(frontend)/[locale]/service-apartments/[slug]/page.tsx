import { serviceApartmentCities } from "@/content/property-cities";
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
import { ServiceApartmentListings } from "../ServiceApartmentListings";

export async function generateStaticParams() {
  return [
    ...(await getPublicPropertySlugs("service-apartment")).map((slug) => ({
      slug,
    })),
    ...serviceApartmentCities.map((city) => ({ slug: city.toLowerCase() })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const city = resolvePropertyCity(serviceApartmentCities, slug);

  if (!city) {
    return getPropertyMetadata(locale, slug, "service-apartment");
  }

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getPropertyListingsContent(locale)).serviceApartments
      .cityMetadata[city],
    path: `/service-apartments/${slug}/`,
  });
}

export default async function ServiceApartmentPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const city = resolvePropertyCity(serviceApartmentCities, slug);

  return city ? (
    <ServiceApartmentListings
      activeCity={city}

      locale={locale}
    />
  ) : (
    <PropertyPage
      locale={locale}
      slug={slug}
      propertyType="service-apartment"
    />
  );
}
