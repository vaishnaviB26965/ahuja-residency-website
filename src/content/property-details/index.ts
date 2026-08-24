import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
} from "@/i18n/localized-content";

import englishContentJson from "./en.json";
import japaneseContentJson from "./ja.json";

export type PropertyDetailText = {
  lead?: string;
  text: string;
};

export type PropertyDetailBlock =
  | {
      level: 3 | 4;
      text: string;
      type: "heading";
    }
  | ({ type: "paragraph" } & PropertyDetailText)
  | {
      items: PropertyDetailText[];
      ordered: boolean;
      type: "list";
    };

export type PropertyDetailsContent = {
  city: string;
  detailBlocks: PropertyDetailBlock[];
  faqs: Array<{
    answer: string;
    question: string;
  }>;
  featureGroups: Array<{
    itemLabels: string[];
    title: string;
  }>;
  floorPlans: Array<{
    description: string;
    name: string;
  }>;
  galleryImageAlts?: string[];
  heroImageAlts: string[];
  name: string;
  roomTypes: Array<{
    description: string;
    features: string[];
    imageAlts: string[];
    name: string;
  }>;
  seo: {
    description: string;
    title: string;
  };
  slug: string;
  summary: string;
  surroundings: Array<{
    heading: string;
    items: Array<{
      distance: string;
      name: string;
    }>;
  }>;
  testimonialQuotes: string[];
};

const englishContent = englishContentJson as PropertyDetailsContent[];
const japaneseContent = japaneseContentJson as PropertyDetailsContent[];

const contentBySlug = new Map<
  string,
  LocalizedContent<PropertyDetailsContent>
>(
  englishContent.map((englishProperty, index) => {
    const japaneseProperty = japaneseContent[index];
    if (!japaneseProperty || japaneseProperty.slug !== englishProperty.slug) {
      throw new Error(
        `Japanese property details are missing for ${englishProperty.slug}`,
      );
    }

    return [
      englishProperty.slug,
      { en: englishProperty, ja: japaneseProperty },
    ];
  }),
);

if (
  contentBySlug.size !== englishContent.length ||
  japaneseContent.length !== englishContent.length
) {
  throw new Error("Property details must contain unique English–Japanese pairs");
}

export const propertyDetailsContentSlugs = [...contentBySlug.keys()];

export function getPropertyDetailsContent(locale: Locale, slug: string) {
  const content = contentBySlug.get(slug);
  return content ? getLocalizedContent(content, locale) : undefined;
}
