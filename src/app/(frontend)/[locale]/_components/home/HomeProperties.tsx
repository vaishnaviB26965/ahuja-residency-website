import { hotels } from "../../hotels/data";
import { serviceApartments } from "../../service-apartments/data";
import type { PropertyArchiveListing } from "../PropertyArchive";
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

function selectPropertyCards(
  listings: readonly PropertyArchiveListing[],
  slugs: readonly string[],
  hrefBase: "/hotels" | "/service-apartments",
  imageOverrides: Readonly<Partial<Record<string, string>>> = {},
): readonly PropertyCard[] {
  return slugs.map((slug) => {
    const listing = listings.find((candidate) => candidate.slug === slug);

    if (!listing) {
      throw new Error(`Featured property not found: ${slug}`);
    }

    return {
      city: listing.city,
      href: `${hrefBase}/${slug}/`,
      image: imageOverrides[slug] ?? listing.image,
      title: listing.accessibleName ?? listing.title,
    };
  });
}

const hotelCards = selectPropertyCards(
  hotels,
  featuredHotelSlugs,
  "/hotels",
  homepageHotelImages,
);
const apartmentCards = selectPropertyCards(
  serviceApartments,
  featuredApartmentSlugs,
  "/service-apartments",
);

export function HomeProperties() {
  return (
    <>
      <PropertyCarousel
        cards={hotelCards}
        description="Our distinct line-up of premium hotels."
        id="premium-hotels-title"
        overline="Your perfect stay, every time"
        title="Ahuja Residences: Premium Hotels & Executive Suites"
      />
      <PropertyCarousel
        cards={apartmentCards}
        description="Our handpicked selection of homely serviced apartments."
        id="signature-apartments-title"
        overline="Feel at home, wherever you are"
        title="Signature Serviced Apartments by Ahuja Residences"
      />
    </>
  );
}
