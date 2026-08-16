import type { PropertyListingSource } from "../_components/PropertyListings";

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
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/luminare.webp",
    slug: "mahindra-luminare",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/57346-2.jpg",
    slug: "central-park",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/dlf-park-place.jpg",
    slug: "dlf-park-place",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/57288.jpg.jpeg",
    slug: "dlf-belaire-sector-54-gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Emaar-Digi-Homes-1536x789.jpg",
    slug: "emaar-digi-home",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Hines-Elevate-.webp",
    slug: "hines-elevate",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Ireo-Grand-Arc.jpg",
    slug: "ireo-grand-arch",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Platinum-Tower-.jpg",
    slug: "suncity-platinum-towers",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/DLF-Primus-1536x720.jpg",
    slug: "dlf-primus-gurgaon",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/The-Rooms-.webp",
    slug: "the-room-central-park-ii",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC01129-1-1536x1024.jpg",
    slug: "la-lagune-gurugram",
  },
  {
    city: "Mumbai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/banner-1.webp",
    slug: "castle-rock-hiranandani-mumbai",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/desktop-banner.jpg",
    slug: "m3m-golf-estate",
  },
  {
    city: "Chennai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Banner.jpg",
    slug: "the-metrozone-by-ozone-group-chennai",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/459783172_26984363651210250_4159123579693746025_n.jpg",
    slug: "belgravia-central-park-ii",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC00520-scaled.jpg",
    slug: "defence-colony-delhi",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC00293-copy-scaled.jpg",
    slug: "vasant-vihar-delhi",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/7-2.jpg",
    slug: "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/facad.jpg",
    slug: "78gokuldham-ahmedabad",
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/kalhaar_blues_greens_12.jpg",
    slug: "kalhar-blues-greens-ahmedabad",
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/ONE49-road-view-top.jpg",
    slug: "one49-ahmedabad",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC01219-1-scaled.jpg",
    slug: "shanti-niketan",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC00825-1-scaled.jpg",
    slug: "anand-niketan",
  },
  {
    city: "Chennai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Banner.jpg",
    slug: "the-crest-velachery-chennai",
  },
] as const satisfies readonly PropertyListingSource<ServiceApartmentCity>[];
