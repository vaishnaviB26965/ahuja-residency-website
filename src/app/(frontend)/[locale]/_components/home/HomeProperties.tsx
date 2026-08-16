import type { HomeContent } from "@/content/home";
import { getPropertyArchivesContent } from "@/content/property-archives";
import type { Locale } from "@/i18n/locales";
import { hotels } from "../../hotels/data";
import { serviceApartments } from "../../service-apartments/data";
import {
  localizePropertyListings,
  type PropertyArchiveListing,
} from "../PropertyArchive";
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
] as const satisfies readonly (typeof hotels)[number]["slug"][];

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
] as const satisfies readonly (typeof serviceApartments)[number]["slug"][];

const homepageHotelImages = {
  "ahuja-residency-noida":
    "https://ahujaresidences.com/wp-content/uploads/2025/03/Noida-Deluxe-room-1-scaled.jpg",
  "ahuja-residency-sunder-nagar":
    "https://ahujaresidences.com/wp-content/uploads/2025/03/Sunder-Nagar-Deluxe-room-3-scaled.jpg",
  "ar-suites-fontana-bay":
    "https://ahujaresidences.com/wp-content/uploads/2025/03/Fontana-Bay-Deluxe-room-1-scaled.jpg",
  "ar-suites-jewels-royale":
    "https://ahujaresidences.com/wp-content/uploads/2025/03/studio-room-3.jpg",
} as const satisfies Partial<
  Record<(typeof featuredHotelSlugs)[number], string>
>;

type CityLabels = HomeContent["locationLabels"];

function selectPropertyCards<City extends keyof CityLabels>(
  listings: readonly PropertyArchiveListing<City>[],
  slugs: readonly string[],
  hrefBase: "/hotels" | "/service-apartments",
  cityLabels: CityLabels,
  imageOverrides: Readonly<Partial<Record<string, string>>> = {},
): readonly PropertyCard[] {
  return slugs.map((slug) => {
    const listing = listings.find((candidate) => candidate.slug === slug);

    if (!listing) {
      throw new Error(`Featured property not found: ${slug}`);
    }

    return {
      city: cityLabels[listing.city],
      href: `${hrefBase}/${slug}/`,
      image: imageOverrides[slug] ?? listing.image,
      title: listing.accessibleName ?? listing.title,
    };
  });
}

export function HomeProperties({
  content,
  locale,
  locationLabels,
}: {
  content: HomeContent["properties"];
  locale: Locale;
  locationLabels: CityLabels;
}) {
  const archiveContent = getPropertyArchivesContent(locale);
  const localizedHotels = localizePropertyListings(
    hotels,
    archiveContent.hotels.listings,
  );
  const localizedApartments = localizePropertyListings(
    serviceApartments,
    archiveContent.serviceApartments.listings,
  );
  const hotelCards = selectPropertyCards(
    localizedHotels,
    featuredHotelSlugs,
    "/hotels",
    locationLabels,
    homepageHotelImages,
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
