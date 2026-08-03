import {
  PropertyCarousel,
  type PropertyCard,
} from "./PropertyCarousel";

const hotelCards: readonly PropertyCard[] = [
  {
    city: "Gurugram",
    href: "/hotels/ar-suites-sohna-road/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-4-scaled.webp",
    title: "AR Suites Sohna Road",
  },
  {
    city: "Gurugram",
    href: "/hotels/hays-air-by-ahuja-residences/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-Hays-10-scaled.webp",
    title: "HAYs AIR by Ahuja Residences",
  },
  {
    city: "Gurugram",
    href: "/hotels/ahuja-residences-gcr/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-8-scaled.webp",
    title: "Ahuja Residences GCR",
  },
  {
    city: "Delhi",
    href: "/hotels/ahuja-residency-sage/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/DSC01819-scaled.jpg",
    title: "Ahuja Residency – SAGE – Delhi",
  },
  {
    city: "Gurugram",
    href: "/hotels/ahuja-residency-cyber-city-1/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/4028-1.jpg",
    title: "Ahuja Residency CYBERCITY-1 – Gurugram",
  },
  {
    city: "Gurugram",
    href: "/hotels/ahuja-residency-mayfield-garden/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/68549.jpg",
    title: "Ahuja Residency Mayfield Garden – Gurugram",
  },
  {
    city: "Gurugram",
    href: "/hotels/ahuja-residency-dlf-phase-2/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/5905.jpg",
    title: "Ahuja Residency DLF PHASE-2 – Gurugram",
  },
  {
    city: "Gurugram",
    href: "/hotels/ahuja-residency-cybercity-2/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/52690.jpg",
    title: "Ahuja Residency CYBERCITY-2 – Gurugram",
  },
  {
    city: "Pune",
    href: "/hotels/ar-suites-jewels-royale/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/studio-room-3.jpg",
    title: "AR Suites JEWELS ROYALE – Pune",
  },
  {
    city: "Pune",
    href: "/hotels/ar-suites-fontana-bay/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/Fontana-Bay-Deluxe-room-1-scaled.jpg",
    title: "AR Suites FONTANA BAY – Pune",
  },
  {
    city: "Noida",
    href: "/hotels/ahuja-residency-noida/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/Noida-Deluxe-room-1-scaled.jpg",
    title: "Ahuja Residency NOIDA",
  },
  {
    city: "Delhi",
    href: "/hotels/ahuja-residency-sunder-nagar/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/Sunder-Nagar-Deluxe-room-3-scaled.jpg",
    title: "Ahuja Residency SUNDER NAGAR – Delhi",
  },
];

const apartmentCards: readonly PropertyCard[] = [
  {
    city: "Chennai",
    href: "/service-apartments/the-crest-velachery-chennai/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Banner.jpg",
    title: "The Crest – Velachery, Chennai",
  },
  {
    city: "Delhi",
    href: "/service-apartments/anand-niketan/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC00825-1-scaled.jpg",
    title: "Anand Niketan -DELHI",
  },
  {
    city: "Delhi",
    href: "/service-apartments/shanti-niketan/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC01219-1-scaled.jpg",
    title: "Shanti Niketan -DELHI",
  },
  {
    city: "Ahmedabad",
    href: "/service-apartments/one49-ahmedabad/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/ONE49-road-view-top.jpg",
    title: "ONE49 – Ahmedabad",
  },
  {
    city: "Ahmedabad",
    href: "/service-apartments/kalhar-blues-greens-ahmedabad/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/kalhaar_blues_greens_12.jpg",
    title: "Kalhar Blues & Greens – Ahmedabad",
  },
  {
    city: "Ahmedabad",
    href: "/service-apartments/78gokuldham-ahmedabad/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/facad.jpg",
    title: "78@Gokuldham – Ahmedabad",
  },
  {
    city: "Gurugram",
    href: "/service-apartments/emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram/",
    image: "https://ahujaresidences.com/wp-content/uploads/2025/05/7-2.jpg",
    title: "Emaar MGF The Villas, DLF Phase 2, Sector 25, Gurugram",
  },
  {
    city: "Delhi",
    href: "/service-apartments/vasant-vihar-delhi/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC00293-copy-scaled.jpg",
    title: "VASANT VIHAR – DELHI",
  },
  {
    city: "Delhi",
    href: "/service-apartments/defence-colony-delhi/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC00520-scaled.jpg",
    title: "DEFENCE COLONY – DELHI",
  },
  {
    city: "Gurugram",
    href: "/service-apartments/belgravia-central-park-ii/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/459783172_26984363651210250_4159123579693746025_n.jpg",
    title: "Belgravia Central Park II – Gurugram",
  },
];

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
