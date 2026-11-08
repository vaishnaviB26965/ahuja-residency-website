import { queryVenues } from "@/cms/queries/venues";
import { getAsagaoContent } from "@/content/asagao";
import { getCafeBreezeContent } from "@/content/cafe-breeze";
import { getContactContent } from "@/content/contact";
import { getFoodBeveragesContent } from "@/content/food-beverages";
import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { RestaurantsPageNew } from "./_components/RestaurantsPageNew";

type FoodBeveragesPageProps = {
  params: Promise<{ locale: Locale }>;
};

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
}: FoodBeveragesPageProps) {
  const { locale } = await params;
  const [content, cafeContent, asagaoContent, contact] = await Promise.all([
    getFoodBeveragesContent(locale),
    getCafeBreezeContent(locale),
    getAsagaoContent(locale),
    getContactContent(locale),
  ]);
  const venues = await queryVenues(locale, [
    ...content.restaurants.map(({ venueKey }) => venueKey),
    ...cafeContent.locationPanel.locations.map(({ venueKey }) => venueKey),
  ]);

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
