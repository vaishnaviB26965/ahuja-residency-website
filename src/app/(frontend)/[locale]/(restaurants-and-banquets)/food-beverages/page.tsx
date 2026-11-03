import type { Metadata } from "next";
import { queryVenues } from "@/cms/queries/venues";
import {
  getVenueDisplayName,
  indexVenues,
  resolveVenueReference,
} from "@/cms/venue-data";
import { getAsagaoContent } from "@/content/asagao";
import { getCafeBreezeContent } from "@/content/cafe-breeze";
import { getContactContent } from "@/content/contact";
import { getFoodBeveragesContent } from "@/content/food-beverages";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { CenteredIntroSection } from "../_components/CenteredIntroSection";
import { CafeLocations } from "../_components/CafeLocations";
import { DiningContact } from "../_components/DiningContact";
import {
  FeatureSections,
} from "../_components/FeatureSections";
import { VenuePageHero } from "../_components/VenuePageHero";
import { RestaurantsPageNew } from "./_components/RestaurantsPageNew";

type FoodBeveragesPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

const restaurantPresentations = [
  {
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
    tone: "sage",
  },
  {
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
    imageSide: "right",
    tone: "blue",
  },
  {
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
    tone: "sage",
  },
  {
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
    imageSide: "right",
    tone: "blue",
  },
  {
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
    tone: "sage",
  },
  {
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
    imageSide: "right",
    tone: "blue",
  },
] as const;

export async function generateMetadata({
  params,
}: FoodBeveragesPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getFoodBeveragesContent(locale)).metadata,
    path: "/food-beverages/",
  });
}

export default async function FoodBeveragesPage({
  params,
  searchParams,
}: FoodBeveragesPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const [content, cafeContent, asagaoContent, contact] = await Promise.all([
    getFoodBeveragesContent(locale), getCafeBreezeContent(locale), getAsagaoContent(locale), getContactContent(locale),
  ]);
  const venues = await queryVenues(
    locale,
    [...content.restaurants.map(({ venueKey }) => venueKey), ...cafeContent.locationPanel.locations.map(({ venueKey }) => venueKey)],
  );
  const review = resolveDesignReview(query.design);

  if (review.design === "new") {
    return (
      <RestaurantsPageNew
        asagaoContent={asagaoContent}
        cafeContent={cafeContent}
        content={content}
        contactEmail={contact.hero.email}
        venues={venues}
      />
    );
  }

  const venueIndex = indexVenues(venues);
  const restaurants = content.restaurants.flatMap((reference, index) => {
    const resolved = resolveVenueReference(venueIndex, reference);
    if (!resolved) return [];

    return [
      {
        alt: resolved.image.alt,
        description: [resolved.venue.summary],
        image: resolved.image.url,
        link: reference.link,
        title: getVenueDisplayName(resolved.venue),
        ...restaurantPresentations[index]!,
      },
    ];
  });

  return (
    <main id="main-content">
      <VenuePageHero
        image={content.hero.image}
        style="food"
        title={content.hero.title}
      />
      <CenteredIntroSection
        eyebrow={content.introduction.eyebrow}
        heights={{ desktop: 294, mobile: 470, tablet: 298 }}
        id="restaurants-introduction-title"
        title={content.introduction.title}
      >
        {content.introduction.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </CenteredIntroSection>
      <FeatureSections idPrefix="restaurant" items={restaurants} />
      <CafeLocations content={cafeContent.locationPanel} venues={venues} />
      <DiningContact
        contactLabel={content.contact.contactLabel}
        copy={content.contact.copy}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        overline={content.contact.overline}
        phone={content.contact.phone}
        phoneHref={content.contact.href}
        tabletHeight={665}
        title={content.contact.title}
      />
    </main>
  );
}
