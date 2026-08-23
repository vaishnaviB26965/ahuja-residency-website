import type { PropertyListingSource } from "@/content/property-listings";
import type { ServiceApartmentCity } from "../../../../content/property-cities.ts";

export {
  serviceApartmentCities,
  type ServiceApartmentCity,
} from "../../../../content/property-cities.ts";

export const serviceApartments = [
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/luminare.webp",
    slug: "mahindra-luminare",
    sortOrder: 1,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/57346-2.jpg",
    slug: "central-park",
    sortOrder: 2,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/dlf-park-place.jpg",
    slug: "dlf-park-place",
    sortOrder: 3,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/57288.jpg.jpeg",
    slug: "dlf-belaire-sector-54-gurugram",
    sortOrder: 4,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Emaar-Digi-Homes-1536x789.jpg",
    slug: "emaar-digi-home",
    sortOrder: 5,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Hines-Elevate-.webp",
    slug: "hines-elevate",
    sortOrder: 6,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Ireo-Grand-Arc.jpg",
    slug: "ireo-grand-arch",
    sortOrder: 7,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Platinum-Tower-.jpg",
    slug: "suncity-platinum-towers",
    sortOrder: 8,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/DLF-Primus-1536x720.jpg",
    slug: "dlf-primus-gurgaon",
    sortOrder: 9,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/The-Rooms-.webp",
    slug: "the-room-central-park-ii",
    sortOrder: 10,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC01129-1-1536x1024.jpg",
    slug: "la-lagune-gurugram",
    sortOrder: 11,
  },
  {
    city: "Mumbai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/banner-1.webp",
    slug: "castle-rock-hiranandani-mumbai",
    sortOrder: 12,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/desktop-banner.jpg",
    slug: "m3m-golf-estate",
    sortOrder: 13,
  },
  {
    city: "Chennai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Banner.jpg",
    slug: "the-metrozone-by-ozone-group-chennai",
    sortOrder: 14,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/459783172_26984363651210250_4159123579693746025_n.jpg",
    slug: "belgravia-central-park-ii",
    sortOrder: 15,
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC00520-scaled.jpg",
    slug: "defence-colony-delhi",
    sortOrder: 16,
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Copy-of-DSC00293-copy-scaled.jpg",
    slug: "vasant-vihar-delhi",
    sortOrder: 17,
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/7-2.jpg",
    slug: "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
    sortOrder: 18,
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/facad.jpg",
    slug: "78gokuldham-ahmedabad",
    sortOrder: 19,
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/kalhaar_blues_greens_12.jpg",
    slug: "kalhar-blues-greens-ahmedabad",
    sortOrder: 20,
  },
  {
    city: "Ahmedabad",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/ONE49-road-view-top.jpg",
    slug: "one49-ahmedabad",
    sortOrder: 21,
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC01219-1-scaled.jpg",
    slug: "shanti-niketan",
    sortOrder: 22,
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC00825-1-scaled.jpg",
    slug: "anand-niketan",
    sortOrder: 23,
  },
  {
    city: "Chennai",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Banner.jpg",
    slug: "the-crest-velachery-chennai",
    sortOrder: 24,
  },
] as const satisfies readonly PropertyListingSource<ServiceApartmentCity>[];
