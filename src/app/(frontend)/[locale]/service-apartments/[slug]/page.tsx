import { getPropertyListingsContent } from "@/content/property-listings";
import { serviceApartmentCities } from "@/content/property-cities";
import { getPublicPropertySlugs } from "@/i18n/public-property-routes";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { resolveDesignReview } from "@/design-review";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { resolvePropertyCity } from "../../_components/PropertyListings";
import { ServiceApartmentListings } from "../ServiceApartmentListings";
import "../../_components/property/property-new.css";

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
    metadata:
      (await getPropertyListingsContent(locale)).serviceApartments.cityMetadata[city],
    path: `/service-apartments/${slug}/`,
  });
}

export default async function ServiceApartmentPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
  searchParams: Promise<{ design?: string | string[] }>;
}) {
  const [{ locale, slug }, query] = await Promise.all([params, searchParams]);
  const city = resolvePropertyCity(serviceApartmentCities, slug);
  const review = resolveDesignReview(query.design);

  return city ? (
    <ServiceApartmentListings
      activeCity={city}
      design={review.design}
      locale={locale}
    />
  ) : (
    <PropertyPage
      design={review.design}
      locale={locale}
      slug={slug}
      propertyType="service-apartment"
    />
  );
}
