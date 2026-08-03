import type { Metadata } from "next";
import { CenteredIntroSection } from "../_components/CenteredIntroSection";
import { DiningContact } from "../_components/DiningContact";
import { FactsGrid } from "../_components/FactsGrid";
import { FeatureSections, type FeatureItem } from "../_components/FeatureSections";
import { LocationBand, LocationMapPanel } from "../_components/LocationSections";
import { VenuePageHero } from "../_components/VenuePageHero";

export const metadata: Metadata = {
  title: "Japanese Restaurants in Gurugram | Ahuja Residences Gurugram",
  description:
    "Stay at Ahuja Residences Gurugram with easy access to top Japanese restaurants, authentic cuisine, modern amenities, and a comfortable stay.",
};

const asagaoFeatures = [
  {
    alt: "Dining area at Asagao Japanese Kitchen and Bar",
    description: [
      "Tucked quietly within AR Suites KLJ Square, Asagao is a homage to Japanese culture and cuisine. With just 58 seats, the space is intimate by design, allowing every meal to feel personal and unhurried.",
      "Whether you are enjoying delicate sashimi, warming up with a bowl of ramen, or sipping a balanced cocktail, Asagao invites you to pause, savour, and reconnect—with the food, your company, and yourself.",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 872,
      mobileImageHeight: 233,
      tabletHeight: 975,
      tabletImageHeight: 399,
      tabletImageWidth: 599,
    },
    eyebrow: "Here, Every Dish Tells a Japanese Story",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Cafe-breeze-9-scaled.jpg",
    link: { href: "tel:+919311751847", label: "Book a Table" },
    title: "The Asagao Experience",
    tone: "sage",
  },
  {
    alt: "Japanese dishes served at Asagao",
    description: [
      "Our menu features a thoughtful selection of Japanese delicacies, from traditional favourites to modern reinterpretations, with an emphasis on purity, balance, and careful technique.",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 612,
      mobileImageHeight: 233,
      tabletHeight: 763,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Asagao-2-1536x1024.jpg",
    imageSide: "right",
    title: "A Menu Rooted in Purity and Craft",
    tone: "blue",
  },
  {
    alt: "Private dining room at Asagao",
    description: [
      "With minimalist Japanese interiors, soft lighting, and gentle music, Asagao is made for guests who value slow moments and authentic connection.",
      "Our hospitality is attentive yet unobtrusive, rooted in the Japanese philosophy of omotenashi, where every guest is cared for with sincerity.",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 694,
      mobileImageHeight: 233,
      tabletHeight: 790,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Asagao-PDR-1536x1024.jpg",
    title: "Stillness, Sophistication & a Sense of Home",
    tone: "sage",
  },
] satisfies readonly FeatureItem[];

const asagaoFacts = [
  [
    "Cuisine",
    "Authentic Japanese food, fresh seafood, small plates, and curated desserts.",
  ],
  ["Bar Offerings", "IFL, IMFL, craft beers, cocktails, and mocktails."],
  [
    "Special Events",
    "Live music nights, themed dinner events, and weekend chef specials.",
  ],
] as const;

export default function AsagaoPage() {
  return (
    <main id="main-content">
      <VenuePageHero
        image="https://ahujaresidences.com/wp-content/uploads/2025/06/Cafe-breeze-9-scaled.jpg"
        style="dining"
        title="Asagao – The Japanese Kitchen & Bar"
      />
      <CenteredIntroSection
        eyebrow="Authentic Japanese Dining"
        heights={{ desktop: 192, mobile: 240, tablet: 204 }}
        id="asagao-introduction-title"
        title="Asagao – The Japanese Kitchen & Bar"
      >
        <p>
          Elegant ambience and a refined dining experience in the heart of Gurugram.
        </p>
      </CenteredIntroSection>
      <FeatureSections idPrefix="asagao-feature" items={asagaoFeatures.slice(0, 2)} mobileGap />
      <FactsGrid facts={asagaoFacts} id="asagao-offerings-title" title="What Awaits at Asagao" />
      <FeatureSections idPrefix="asagao-atmosphere" items={asagaoFeatures.slice(2)} />
      <LocationBand
        id="asagao-location-title"
        image="https://ahujaresidences.com/wp-content/uploads/2025/06/Asagao-PDR-1536x1024.jpg"
        title="Asagao – The Japanese Kitchen & Bar"
      />
      <LocationMapPanel
        mapHref="https://maps.google.com/?q=Asagao+The+Japanese+Kitchen+NH-8+Sector+83+Gurugram"
        title="An authentic Japanese experience awaits at Asagao."
      />
      <DiningContact
        copy="Plan a quiet dinner, a business meal, or a special evening at Asagao. Our team can help with table reservations and group dining."
        mobileHeight={795}
        phone="+91 9311751847 / 9773796460"
        phoneHref="tel:+919311751847"
        tabletHeight={722}
        title="Let’s Plan Your Visit to Asagao"
      />
    </main>
  );
}
