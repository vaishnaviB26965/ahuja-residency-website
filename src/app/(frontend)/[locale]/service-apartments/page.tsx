import type { Metadata } from "next";
import { getPropertyListingsContent } from "@/content/property-listings";
import { serviceApartmentCities } from "@/content/property-cities";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { resolveDesignReview } from "@/design-review";
import { resolvePropertyCity } from "../_components/PropertyListings";
import { ServiceApartmentListings } from "./ServiceApartmentListings";

type ServiceApartmentsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{
    city?: string | string[];
    design?: string | string[];
  }>;
};

export async function generateMetadata({
  params,
}: ServiceApartmentsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getPropertyListingsContent(locale)).serviceApartments.metadata,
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
  const review = resolveDesignReview(query.design);
  return (
    <ServiceApartmentListings
      activeCity={activeCity}
      design={review.design}
      locale={locale}
    />
  );
}
