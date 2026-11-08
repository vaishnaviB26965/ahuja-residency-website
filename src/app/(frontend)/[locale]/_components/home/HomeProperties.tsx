import type { HomepageContent } from "@/cms/homepage-data";
import {
  getPropertyCityLabel,
  type PropertyCityLabels,
} from "@/content/property-listings";

import type { Locale } from "@/i18n/locales";
import { getPropertySearchResults } from "../../_data/propertySearch";
import { PropertyCarousel } from "./PropertyCarousel";

export async function HomeProperties({
  content,
  locale,
  locationLabels,
}: {
  content: HomepageContent["properties"];
  locale: Locale;
  locationLabels: PropertyCityLabels;
}) {
  const allProperties = await getPropertySearchResults({}, locale);
  const featuredProperties = [
    "hays-air-by-ahuja-residences",
    "ahuja-residency-sage",
    "air-by-ahuja-residences",
    "ar-suites-jewels-royale",
    "ar-suites-klj-square",
    "ar-suites-sohna-road",
  ].flatMap((slug) => {
    const listing = allProperties.find((property) => property.slug === slug);
    return listing ? [listing] : [];
  });
  const allPropertyCards = featuredProperties.map((listing) => ({
    city: getPropertyCityLabel(locationLabels, listing.city),
    href: listing.href,
    title: listing.accessibleName ?? listing.title,
    category:
      listing.propertyType === "hotel"
        ? content.hotelLabel
        : content.apartmentLabel,
    description: listing.redesignSummary ?? listing.summary,
    image: listing.homepageImage ?? listing.image,
  }));

  return (
    <PropertyCarousel
      cards={allPropertyCards}
      id="explore-properties-title"
      nextLabel={content.next}
      previousLabel={content.previous}
      roleDescription={content.carouselLabel}
      title={content.title}
      viewAll={{
        href: "/blogs/search-listing/",
        label: `${content.viewAll} (${new Intl.NumberFormat(locale).format(allProperties.length)})`,
      }}
      viewMoreLabel={content.viewProperty}
    />
  );
}
