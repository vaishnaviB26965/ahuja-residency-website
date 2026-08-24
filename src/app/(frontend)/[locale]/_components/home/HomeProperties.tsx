import type { HomeContent } from "@/content/home";
import {
  getPropertyCityLabel,
  type PropertyListing,
  type PropertyCityLabels,
} from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { getPropertyListings } from "../../_data/propertyListings";
import { propertyHomepageImages } from "../../_data/propertyHomepageImages";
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
  imageOverrides: Readonly<Partial<Record<string, string>>> = {},
): readonly PropertyCard[] {
  return slugs.flatMap((slug) => {
    const listing = listings.find((candidate) => candidate.slug === slug);

    if (!listing) {
      return [];
    }

    return [
      {
        city: getPropertyCityLabel(cityLabels, listing.city),
        href: `${hrefBase}/${slug}/`,
        image: listing.homepageImage ?? imageOverrides[slug] ?? listing.image,
        title: listing.accessibleName ?? listing.title,
      },
    ];
  });
}

export async function HomeProperties({
  content,
  locale,
  locationLabels,
}: {
  content: HomeContent["properties"];
  locale: Locale;
  locationLabels: CityLabels;
}) {
  const [localizedHotels, localizedApartments] = await Promise.all([
    getPropertyListings(locale, "hotel"),
    getPropertyListings(locale, "service-apartment"),
  ]);
  const hotelCards = selectPropertyCards(
    localizedHotels,
    featuredHotelSlugs,
    "/hotels",
    locationLabels,
    propertyHomepageImages,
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
