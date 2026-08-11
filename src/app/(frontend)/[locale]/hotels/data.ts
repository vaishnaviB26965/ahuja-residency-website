import type { PropertyArchiveListing } from "../_components/PropertyArchive";

export const hotelCities = ["Delhi", "Gurugram", "Noida", "Pune"] as const;

export type HotelCity = (typeof hotelCities)[number];

export const hotels = [
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/20539-1.jpg",
    slug: "air-by-ahuja-residences",
    title: "AIR By Ahuja Residences – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/77582-1.jpg",
    slug: "ar-suites-klj-square",
    title: "AR Suites KLJ SQUARE – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/33052.jpg",
    slug: "ahuja-residency-parklane",
    title: "Ahuja Residency PARKLANE – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/5963.jpg",
    slug: "ahuja-residency-city-centre",
    title: "Ahuja Residency CITY CENTRE – Gurugram",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/44685.jpg",
    slug: "ahuja-residency-sunder-nagar",
    title: "Ahuja Residency SUNDER NAGAR – Delhi",
  },
  {
    city: "Noida",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/6759.jpg",
    slug: "ahuja-residency-noida",
    title: "Ahuja Residency NOIDA",
  },
  {
    city: "Pune",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/32709.png",
    slug: "ar-suites-fontana-bay",
    title: "AR Suites FONTANA BAY – Pune",
  },
  {
    city: "Pune",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/28693.jpg",
    slug: "ar-suites-jewels-royale",
    title: "AR Suites JEWELS ROYALE – Pune",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/52690.jpg",
    slug: "ahuja-residency-cybercity-2",
    title: "Ahuja Residency CYBERCITY-2 – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/5905.jpg",
    slug: "ahuja-residency-dlf-phase-2",
    title: "Ahuja Residency DLF PHASE-2 – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/68549.jpg",
    slug: "ahuja-residency-mayfield-garden",
    title: "Ahuja Residency Mayfield Garden – Gurugram",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/4028-1.jpg",
    slug: "ahuja-residency-cyber-city-1",
    title: "Ahuja Residency CYBERCITY-1 – Gurugram",
  },
  {
    city: "Delhi",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/DSC01819-scaled.jpg",
    slug: "ahuja-residency-sage",
    title: "Ahuja Residency – SAGE – Delhi",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-GCR-8-scaled.webp",
    slug: "ahuja-residences-gcr",
    title: "Ahuja Residences GCR",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/Ahuja-Residency-Hays-10-scaled.webp",
    slug: "hays-air-by-ahuja-residences",
    title: "HAYs AIR by Ahuja Residences",
  },
  {
    city: "Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/10/AR-Suites-Sohna-Road-4-scaled.webp",
    slug: "ar-suites-sohna-road",
    title: "AR Suites Sohna Road",
  },
] as const satisfies readonly PropertyArchiveListing<HotelCity>[];
