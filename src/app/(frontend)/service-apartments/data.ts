import type { PropertyArchiveListing } from "../_components/PropertyArchive";

export const serviceApartmentCities = [
  "Ahmedabad",
  "Chennai",
  "Delhi",
  "Gurugram",
  "Mumbai",
] as const;

export type ServiceApartmentCity = (typeof serviceApartmentCities)[number];

export const serviceApartments = [
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/Crest-FACAD-1536x1024.webp",
    slug: "dlf-crest-sector-54-gurgaon",
    title: "DLF CREST Sector 54 Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/luminare.webp",
    slug: "mahindra-luminare",
    title: "Mahindra Luminare – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/57346-2.jpg",
    slug: "central-park",
    title: "Central Park – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/dlf-park-place.jpg",
    slug: "dlf-park-place",
    title: "DLF PARK PLACE – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/57288.jpg.jpeg",
    slug: "dlf-belaire-sector-54-gurugram",
    title: "DLF BELAIRE Sector 54 Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Emaar-Digi-Homes-1536x789.jpg",
    slug: "emaar-digi-home",
    title: "EMAAR DIGI HOME – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Hines-Elevate-.webp",
    slug: "hines-elevate",
    title: "Hines Elevate – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Ireo-Grand-Arc.jpg",
    slug: "ireo-grand-arch",
    title: "IREO GRAND ARCH – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Platinum-Tower-.jpg",
    slug: "suncity-platinum-towers",
    title: "Suncity Platinum Towers – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/DLF-Primus-1536x720.jpg",
    slug: "dlf-primus-gurgaon",
    title: "DLF PRIMUS, GURGAON",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/The-Rooms-.webp",
    slug: "the-room-central-park-ii",
    title: "The Room – Central Park II – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC01129-1-1536x1024.jpg",
    slug: "la-lagune-gurugram",
    title: "La-Lagune Gurugram",
  },
  {
    city: "Mumbai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/banner-1.webp",
    slug: "castle-rock-hiranandani-mumbai",
    title: "Castle Rock Hiranandani Mumbai",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/desktop-banner.jpg",
    slug: "m3m-golf-estate",
    title: "M3M Golf Estate – Gurugram",
  },
  {
    city: "Chennai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Banner.jpg",
    slug: "the-metrozone-by-ozone-group-chennai",
    title: "The Metrozone by Ozone Group Chennai",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/459783172_26984363651210250_4159123579693746025_n.jpg",
    slug: "belgravia-central-park-ii",
    title: "Belgravia Central Park II – Gurugram",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC00520-scaled.jpg",
    slug: "defence-colony-delhi",
    title: "DEFENCE COLONY – DELHI",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC00293-copy-scaled.jpg",
    slug: "vasant-vihar-delhi",
    title: "VASANT VIHAR – DELHI",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/7-2.jpg",
    accessibleName:
      "Emaar MGF The Villas, DLF Phase 2, Sector 25, Gurugram",
    slug: "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
    title: "Emaar MGF The Villas, DLF Phase 2, Sector 25, Guru...",
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/facad.jpg",
    slug: "78gokuldham-ahmedabad",
    title: "78@Gokuldham – Ahmedabad",
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/kalhaar_blues_greens_12.jpg",
    slug: "kalhar-blues-greens-ahmedabad",
    title: "Kalhar Blues & Greens – Ahmedabad",
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/ONE49-road-view-top.jpg",
    slug: "one49-ahmedabad",
    title: "ONE49 – Ahmedabad",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC01219-1-scaled.jpg",
    slug: "shanti-niketan",
    title: "Shanti Niketan -DELHI",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC00825-1-scaled.jpg",
    slug: "anand-niketan",
    title: "Anand Niketan -DELHI",
  },
  {
    city: "Chennai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Banner.jpg",
    slug: "the-crest-velachery-chennai",
    title: "The Crest – Velachery, Chennai",
  },
] as const satisfies readonly PropertyArchiveListing<ServiceApartmentCity>[];
