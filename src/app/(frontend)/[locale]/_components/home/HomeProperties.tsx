import type { HomeContent } from "@/content/home";
import type { HomeRedesignContent } from "@/content/home-redesign";
import {
  getPropertyCityLabel,
  type PropertyListing,
  type PropertyCityLabels,
} from "@/content/property-listings";
import { addDesignReviewToHref } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getPropertyListings } from "../../_data/propertyListings";
import { getPropertySearchResults } from "../../_data/propertySearch";
import {
  PropertyCarousel,
  type PropertyCard,
} from "./PropertyCarousel";

const featuredHotelSlugs = [
  "ar-suites-sohna-road",
  "hays-air-by-ahuja-residences",
  "ahuja-residences-gcr",
  "ahuja-residency-sage",
  "ahuja-residency-cyber-city-1",
  "ahuja-residency-mayfield-garden",
  "ahuja-residency-dlf-phase-2",
  "ahuja-residency-cybercity-2",
  "ar-suites-jewels-royale",
  "ar-suites-fontana-bay",
  "ahuja-residency-noida",
  "ahuja-residency-sunder-nagar",
] as const satisfies readonly string[];

const featuredApartmentSlugs = [
  "the-crest-velachery-chennai",
  "anand-niketan",
  "shanti-niketan",
  "one49-ahmedabad",
  "kalhar-blues-greens-ahmedabad",
  "78gokuldham-ahmedabad",
  "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
  "vasant-vihar-delhi",
  "defence-colony-delhi",
  "belgravia-central-park-ii",
] as const satisfies readonly string[];

type CityLabels = PropertyCityLabels;

function selectPropertyCards(
  listings: readonly PropertyListing[],
  slugs: readonly string[],
  hrefBase: "/hotels" | "/service-apartments",
  cityLabels: CityLabels,
  category?: string,
): readonly PropertyCard[] {
  return slugs.flatMap((slug) => {
    const listing = listings.find((candidate) => candidate.slug === slug);

    if (!listing) {
      return [];
    }

    return [
      createPropertyCard(
        listing,
        `${hrefBase}/${slug}/`,
        cityLabels,
        category,
      ),
    ];
  });
}

function createPropertyCard(
  listing: PropertyListing,
  href: string,
  cityLabels: CityLabels,
  category?: string,
): PropertyCard {
  return {
    ...(category ? { category } : {}),
    city: getPropertyCityLabel(cityLabels, listing.city),
    href,
    image: listing.homepageImage ?? listing.image,
    title: listing.accessibleName ?? listing.title,
  };
}

export async function HomeProperties({
  content,
  locale,
  locationLabels,
  redesign,
}: {
  content: HomeContent["properties"];
  locale: Locale;
  locationLabels: CityLabels;
  redesign?: HomeRedesignContent["properties"];
}) {
  if (redesign) {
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
      ...createPropertyCard(
        listing,
        addDesignReviewToHref(listing.href, "new"),
        locationLabels,
        listing.propertyType === "hotel"
          ? redesign.hotelLabel
          : redesign.apartmentLabel,
      ),
      description: listing.redesignSummary ?? listing.summary,
      image:
        listing.redesignHomepageImage ?? listing.homepageImage ?? listing.image,
    }));

    return (
      <PropertyCarousel
        autoplay={false}
        design="new"
        cards={allPropertyCards}
        id="explore-properties-title"
        nextLabel={redesign.next}
        pauseLabel={content.pauseCarousel}
        playLabel={content.playCarousel}
        previousLabel={redesign.previous}
        roleDescription={redesign.carouselLabel}
        title={redesign.title}
        viewAll={{
          href: addDesignReviewToHref("/blogs/search-listing/", "new"),
          label: `${redesign.viewAll} (${new Intl.NumberFormat(locale).format(allProperties.length)})`,
        }}
        viewMoreLabel={redesign.viewProperty}
      />
    );
  }

  const [localizedHotels, localizedApartments] = await Promise.all([
    getPropertyListings(locale, "hotel"),
    getPropertyListings(locale, "service-apartment"),
  ]);
  const hotelCards = selectPropertyCards(
    localizedHotels,
    featuredHotelSlugs,
    "/hotels",
    locationLabels,
  );
  const apartmentCards = selectPropertyCards(
    localizedApartments,
    featuredApartmentSlugs,
    "/service-apartments",
    locationLabels,
  );

  return (
    <>
      <PropertyCarousel
        cards={hotelCards}
        description={content.hotels.description}
        id="premium-hotels-title"
        nextLabel={content.hotels.next}
        overline={content.hotels.overline}
        pauseLabel={content.pauseCarousel}
        playLabel={content.playCarousel}
        previousLabel={content.hotels.previous}
        roleDescription={content.carouselLabel}
        title={content.hotels.title}
        viewMoreLabel={content.viewMore}
      />
      <PropertyCarousel
        cards={apartmentCards}
        description={content.apartments.description}
        id="signature-apartments-title"
        nextLabel={content.apartments.next}
        overline={content.apartments.overline}
        pauseLabel={content.pauseCarousel}
        playLabel={content.playCarousel}
        previousLabel={content.apartments.previous}
        roleDescription={content.carouselLabel}
        title={content.apartments.title}
        viewMoreLabel={content.viewMore}
      />
    </>
  );
}
