import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { resolvePropertyCity } from "../../_components/PropertyListings";
import { getPropertyParams } from "../../_data/propertyContent";
import { serviceApartmentCities } from "../data";
import { ServiceApartmentListings } from "../ServiceApartmentListings";

export function generateStaticParams() {
  return [
    ...getPropertyParams("service-apartment"),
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

  return city
    ? getPropertyListingsContent(locale).serviceApartments.cityMetadata[city]
    : getPropertyMetadata(locale, slug, "service-apartment");
}

export default async function ServiceApartmentPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const city = resolvePropertyCity(serviceApartmentCities, slug);

  return city ? (
    <ServiceApartmentListings activeCity={city} locale={locale} />
  ) : (
    <PropertyPage
      locale={locale}
      slug={slug}
      propertyType="service-apartment"
    />
  );
}
