import type { PropertyListingSource } from "@/content/property-listings";
import type { HotelCity } from "../../../../content/property-cities.ts";

export {
  hotelCities,
  type HotelCity,
} from "../../../../content/property-cities.ts";

export const hotels = [
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/20539-1.jpg",
    slug: "air-by-ahuja-residences",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/77582-1.jpg",
    slug: "ar-suites-klj-square",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/33052.jpg",
    slug: "ahuja-residency-parklane",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/5963.jpg",
    slug: "ahuja-residency-city-centre",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/44685.jpg",
    slug: "ahuja-residency-sunder-nagar",
  },
  {
    city: "Noida",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/6759.jpg",
    slug: "ahuja-residency-noida",
  },
  {
    city: "Pune",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/32709.png",
    slug: "ar-suites-fontana-bay",
  },
  {
    city: "Pune",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/28693.jpg",
    slug: "ar-suites-jewels-royale",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/52690.jpg",
    slug: "ahuja-residency-cybercity-2",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/5905.jpg",
    slug: "ahuja-residency-dlf-phase-2",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/68549.jpg",
    slug: "ahuja-residency-mayfield-garden",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/4028-1.jpg",
    slug: "ahuja-residency-cyber-city-1",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/DSC01819-scaled.jpg",
    slug: "ahuja-residency-sage",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-8-scaled.webp",
    slug: "ahuja-residences-gcr",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-Hays-10-scaled.webp",
    slug: "hays-air-by-ahuja-residences",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-4-scaled.webp",
    slug: "ar-suites-sohna-road",
  },
] as const satisfies readonly PropertyListingSource<HotelCity>[];
