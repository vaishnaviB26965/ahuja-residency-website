import { serviceApartmentCities } from "@/content/property-cities";
import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import type { Metadata } from "next";

import { resolvePropertyCity } from "@/content/property-cities";
import { ServiceApartmentListings } from "./ServiceApartmentListings";

type ServiceApartmentsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{
    city?: string | string[];
  }>;
};

export async function generateMetadata({
  params,
}: ServiceApartmentsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getPropertyListingsContent(locale)).serviceApartments
      .metadata,
    path: "/service-apartments/",
  });
}

export default async function ServiceApartmentsPage({
  params,
  searchParams,
}: ServiceApartmentsPageProps) {
  const { locale } = await params;
  const query = await searchParams;
  const activeCity = resolvePropertyCity(serviceApartmentCities, query.city);

  return (
    <ServiceApartmentListings
      activeCity={activeCity}

      locale={locale}
    />
  );
}
