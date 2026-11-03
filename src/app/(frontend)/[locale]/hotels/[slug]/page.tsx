import { getPropertyListingsContent } from "@/content/property-listings";
import { hotelCities } from "@/content/property-cities";
import { getPublicPropertySlugs } from "@/i18n/public-property-routes";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { resolveDesignReview } from "@/design-review";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { resolvePropertyCity } from "../../_components/PropertyListings";
import { HotelListings } from "../HotelListings";
import "../../_components/property/property-new.css";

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
    metadata: (await getPropertyListingsContent(locale)).hotels.cityMetadata[city],
    path: `/hotels/${slug}/`,
  });
}

export default async function HotelPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
  searchParams: Promise<{ design?: string | string[] }>;
}) {
  const [{ locale, slug }, query] = await Promise.all([params, searchParams]);
  const city = resolvePropertyCity(hotelCities, slug);
  const review = resolveDesignReview(query.design);

  return city ? (
    <HotelListings activeCity={city} design={review.design} locale={locale} />
  ) : (
    <PropertyPage
      design={review.design}
      locale={locale}
      slug={slug}
      propertyType="hotel"
    />
  );
}
