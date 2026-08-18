import {
  getPropertyDetailsContent,
  propertyDetailsContentSlugs,
  type PropertyDetailBlock,
  type PropertyDetailText,
} from "@/content/property-details";
import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
} from "@/i18n/localized-content";

import { localizeProperty } from "./localizeProperty";
import snapshot from "./property-content.generated.json";

export type PropertyType = "hotel" | "service-apartment";

export type PropertyImage = {
  alt: string;
  url: string;
};

export type { PropertyDetailBlock };

export type PropertyContent = {
  actionMode: "booking" | "enquiry";
  city: string;
  detailBlocks: PropertyDetailBlock[];
  faqs: Array<{
    answer: string;
    question: string;
  }>;
  featureGroups: Array<{
    items: Array<{
      icon: string;
      label: string;
    }>;
    title: string;
  }>;
  floorPlans: Array<{
    description: string;
    image: string;
    name: string;
  }>;
  googleReviewsUrl: string;
  heroImages: PropertyImage[];
  mapEmbedUrl: string;
  name: string;
  propertyType: PropertyType;
  roomTypes: Array<{
    description: string;
    features: string[];
    images: PropertyImage[];
    name: string;
  }>;
  seo: {
    description: string;
    image: string;
    title: string;
  };
  slug: string;
  sourceName: string;
  sourceUrl: string;
  summary: string;
  surroundings: Array<{
    heading: string;
    items: Array<{
      distance: string;
      name: string;
    }>;
  }>;
  testimonials: Array<{
    author: string;
    quote: string;
    rating: number;
  }>;
};

type PropertyContentSnapshot = {
  capturedAt: string;
  properties: PropertyContent[];
  source: string;
};

const propertySnapshot: PropertyContentSnapshot = {
  capturedAt: snapshot.capturedAt,
  properties: snapshot.properties.map((property) => ({
    ...property,
    actionMode: parseActionMode(property.actionMode),
    detailBlocks: property.detailBlocks.map(parsePropertyDetailBlock),
    propertyType: parsePropertyType(property.propertyType),
  })),
  source: snapshot.source,
};

export const properties = propertySnapshot.properties;

const propertyBySlug = new Map(
  properties.map((property) => [property.slug, property]),
);

if (propertyBySlug.size !== properties.length) {
  throw new Error("Property slugs must be unique");
}

const localizedPropertyBySlug = new Map<
  string,
  LocalizedContent<PropertyContent>
>(
  propertyDetailsContentSlugs.map((slug) => {
    const property = propertyBySlug.get(slug);
    const englishContent = getPropertyDetailsContent("en", slug);
    const japaneseContent = getPropertyDetailsContent("ja", slug);

    if (!property || !englishContent || !japaneseContent) {
      throw new Error(`Complete property details are missing for ${slug}`);
    }

    return [
      slug,
      {
        en: localizeProperty(property, englishContent),
        ja: localizeProperty(property, japaneseContent),
      },
    ];
  }),
);

export function findProperty(
  locale: Locale,
  slug: string,
  propertyType: PropertyType,
) {
  const property = propertyBySlug.get(slug);

  if (!property || property.propertyType !== propertyType) {
    return;
  }

  const localizedProperty = localizedPropertyBySlug.get(slug);
  if (localizedProperty) {
    return getLocalizedContent(localizedProperty, locale);
  }

  // The English reconstruction remains available while property translations
  // are added incrementally. Japanese never reads from that English snapshot.
  return locale === "en" ? property : undefined;
}

export function getPropertyPath(property: PropertyContent) {
  const directory =
    property.propertyType === "hotel" ? "hotels" : "service-apartments";

  return `/${directory}/${property.slug}/`;
}

export function getPropertyParams(propertyType: PropertyType) {
  return properties
    .filter((property) => property.propertyType === propertyType)
    .map(({ slug }) => ({ slug }));
}

function parseActionMode(value: string): PropertyContent["actionMode"] {
  if (value === "booking" || value === "enquiry") {
    return value;
  }

  throw new Error(`Unknown property action mode: ${value}`);
}

function parsePropertyType(value: string): PropertyType {
  if (value === "hotel" || value === "service-apartment") {
    return value;
  }

  throw new Error(`Unknown property type: ${value}`);
}

function parsePropertyDetailBlock(value: unknown): PropertyDetailBlock {
  if (!isRecord(value)) {
    throw new Error("Invalid property detail block.");
  }

  if (value.type === "heading") {
    if (
      (value.level === 3 || value.level === 4) &&
      typeof value.text === "string"
    ) {
      return { level: value.level, text: value.text, type: "heading" };
    }

    throw new Error("Invalid property detail heading.");
  }

  if (value.type === "paragraph") {
    return { ...parsePropertyDetailText(value), type: "paragraph" };
  }

  if (
    value.type === "list" &&
    typeof value.ordered === "boolean" &&
    Array.isArray(value.items)
  ) {
    return {
      items: value.items.map(parsePropertyDetailText),
      ordered: value.ordered,
      type: "list",
    };
  }

  throw new Error("Unknown property detail block.");
}

function parsePropertyDetailText(value: unknown): PropertyDetailText {
  if (
    !isRecord(value) ||
    typeof value.text !== "string" ||
    (value.lead !== undefined && typeof value.lead !== "string")
  ) {
    throw new Error("Invalid property detail text.");
  }

  return value.lead ? { lead: value.lead, text: value.text } : { text: value.text };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
