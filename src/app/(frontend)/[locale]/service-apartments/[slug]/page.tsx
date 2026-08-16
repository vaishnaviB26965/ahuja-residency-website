import { getPropertyArchivesContent } from "@/content/property-archives";
import type { Locale } from "@/i18n/locales";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { resolveArchiveCity } from "../../_components/PropertyArchive";
import { getPropertyParams } from "../../_data/propertyContent";
import { serviceApartmentCities } from "../data";
import { ServiceApartmentArchive } from "../ServiceApartmentArchive";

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
  const city = resolveArchiveCity(serviceApartmentCities, slug);

  return city
    ? getPropertyArchivesContent(locale).serviceApartments.cityMetadata[city]
    : getPropertyMetadata(slug, "service-apartment");
}

export default async function ServiceApartmentPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const city = resolveArchiveCity(serviceApartmentCities, slug);

  return city ? (
    <ServiceApartmentArchive activeCity={city} locale={locale} />
  ) : (
    <PropertyPage slug={slug} propertyType="service-apartment" />
  );
}
