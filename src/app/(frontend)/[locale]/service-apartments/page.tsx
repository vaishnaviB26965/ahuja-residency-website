import type { Metadata } from "next";
import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { resolvePropertyCity } from "../_components/PropertyListings";
import { serviceApartmentCities } from "./data";
import { ServiceApartmentListings } from "./ServiceApartmentListings";

type ServiceApartmentsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ city?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: ServiceApartmentsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getPropertyListingsContent(locale).serviceApartments.metadata;
}

export default async function ServiceApartmentsPage({
  params,
  searchParams,
}: ServiceApartmentsPageProps) {
  const { locale } = await params;
  const activeCity = resolvePropertyCity(
    serviceApartmentCities,
    (await searchParams).city,
  );
  return (
    <ServiceApartmentListings activeCity={activeCity} locale={locale} />
  );
}
