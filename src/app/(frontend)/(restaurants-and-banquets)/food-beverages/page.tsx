import type { Metadata } from "next";
import { CenteredIntroSection } from "../_components/CenteredIntroSection";
import { DiningContact } from "../_components/DiningContact";
import { FeatureSections, type FeatureItem } from "../_components/FeatureSections";
import { VenuePageHero } from "../_components/VenuePageHero";

export const metadata: Metadata = {
  title: "Food & Beverages - Ahuja Residences",
};

const restaurants = [
  {
    alt: "Café Breeze dining room at AIR by Ahuja Residences",
    description: [
      "A serene all-day multicuisine restaurant serving authentic flavours in a refined, elegant setting.",
    ],
    dimensions: {
      desktopGap: 56,
      desktopHeight: 420,
      desktopImageHeight: 300,
      desktopImageWidth: 500,
      mobileHeight: 620,
      mobileImageHeight: 210,
      tabletHeight: 694,
      tabletImageHeight: 299,
      tabletImageWidth: 499,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/JCM-77-BANQUET.jpg",
    link: { href: "/cafe-breeze/", label: "Explore More" },
    title: "Café Breeze — AIR by Ahuja Residences",
    tone: "sage",
  },
  {
    alt: "Warm Welcome Café at AR Suites KLJ Square",
    description: [
      "A cosy, laid-back café for relaxed conversations over fresh brews, pastries, and comfort bites.",
    ],
    dimensions: {
      desktopColumnWidth: 524,
      desktopHeight: 440,
      desktopImageHeight: 320,
      desktopImageWidth: 473,
      mobileHeight: 674,
      mobileImageHeight: 237,
      tabletHeight: 733,
      tabletImageHeight: 301,
      tabletImageWidth: 444,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/0F5A3591d-1.jpg",
    imageSide: "right",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "The Warm Welcome Café — AR Suites KLJ Square",
    tone: "blue",
  },
  {
    alt: "Asagao Japanese Kitchen and Bar",
    description: [
      "An authentic Japanese dining destination in Gurugram, pairing traditional flavours with a thoughtfully curated bar.",
    ],
    dimensions: {
      desktopHeight: 550,
      desktopImageHeight: 430,
      desktopImageWidth: 516,
      mobileHeight: 762,
      mobileImageHeight: 292,
      tabletHeight: 959,
      tabletImageHeight: 500,
      tabletImageWidth: 600,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/93298.jpg.jpeg",
    link: { href: "/asagao/", label: "Explore More" },
    title: "Asagao, Japanese Kitchen & Bar — AR Suites KLJ Square",
    tone: "sage",
  },
  {
    alt: "Café Breeze multicuisine dining room at AR Suites KLJ Square",
    description: [
      "A tastefully designed multicuisine restaurant offering global flavours and warm hospitality in a refined ambience.",
    ],
    dimensions: {
      desktopHeight: 557,
      desktopImageHeight: 437,
      desktopImageWidth: 524,
      mobileHeight: 729,
      mobileImageHeight: 292,
      tabletHeight: 959,
      tabletImageHeight: 500,
      tabletImageWidth: 600,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/47181.jpg.jpeg",
    imageSide: "right",
    link: { href: "/cafe-breeze/", label: "Explore More" },
    title: "Café Breeze — AR Suites KLJ Square",
    tone: "blue",
  },
  {
    alt: "Café Breeze at Ahuja Residency Mayfield Garden",
    description: [
      "Comfort food meets understated elegance at this multicuisine restaurant known for clean flavours and a calm atmosphere.",
    ],
    dimensions: {
      desktopHeight: 550,
      desktopImageHeight: 430,
      desktopImageWidth: 516,
      mobileHeight: 762,
      mobileImageHeight: 292,
      tabletHeight: 959.5,
      tabletImageHeight: 500,
      tabletImageWidth: 600,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/29299.jpg",
    link: { href: "/cafe-breeze/", label: "Explore More" },
    title: "Café Breeze — Ahuja Residency Mayfield Garden",
    tone: "sage",
  },
  {
    alt: "Atrium Restaurant at AR Suites Jewels Royale in Pune",
    description: [
      "Bright, inviting, and multicuisine by nature, Atrium offers an elevated yet familiar dining experience in Pune.",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 670,
      mobileImageHeight: 233,
      tabletHeight: 859,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/IMG_5717-scaled.jpg",
    imageSide: "right",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Atrium Restaurant — AR Suites Jewels Royale, Pune",
    tone: "blue",
  },
] satisfies readonly FeatureItem[];

export default function FoodBeveragesPage() {
  return (
    <main id="main-content">
      <VenuePageHero
        image="https://ahujaresidences.com/wp-content/uploads/2025/01/3-2.png"
        style="food"
        title="Restaurants"
      />
      <CenteredIntroSection
        eyebrow="Where Dining Becomes a Memory"
        heights={{ desktop: 294, mobile: 470, tablet: 298 }}
        id="restaurants-introduction-title"
        title="Curated Menus. Distinctive Ambience. Hospitality on Every Plate."
      >
        <p>
          Each dining space at Ahuja Residences reflects our commitment to comfort,
          culture, and culinary integrity. From laid-back cafés to specialty
          restaurants, we serve thoughtfully prepared meals in atmospheres suited to
          a working breakfast, a quiet evening, or a celebratory dinner.
        </p>
        <p>
          These are places where conversations unfold, memories are made, and the
          everyday feels a little more special.
        </p>
      </CenteredIntroSection>
      <FeatureSections idPrefix="restaurant" items={restaurants} />
      <DiningContact
        copy="From curated menus to cosy corners, every dining experience is designed to feel special. Reach out for reservations, event dining options, or details about our culinary offerings."
        tabletHeight={665}
        title="Let Us Set the Table for You"
      />
    </main>
  );
}
