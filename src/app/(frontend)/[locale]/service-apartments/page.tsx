import type { Metadata } from "next";
import { getPropertyArchivesContent } from "@/content/property-archives";
import type { Locale } from "@/i18n/locales";
import { resolveArchiveCity } from "../_components/PropertyArchive";
import { serviceApartmentCities } from "./data";
import { ServiceApartmentArchive } from "./ServiceApartmentArchive";

type ServiceApartmentsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ city?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: ServiceApartmentsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getPropertyArchivesContent(locale).serviceApartments.metadata;
}

export default async function ServiceApartmentsPage({
  params,
  searchParams,
}: ServiceApartmentsPageProps) {
  const { locale } = await params;
  const activeCity = resolveArchiveCity(
    serviceApartmentCities,
    (await searchParams).city,
  );
  return (
    <ServiceApartmentArchive activeCity={activeCity} locale={locale} />
  );
}
