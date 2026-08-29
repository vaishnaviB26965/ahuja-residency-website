import {
  getPropertyDetailsContent,
  propertyDetailsContentSlugs,
  type PropertyDetailBlock,
} from "@/content/property-details";
import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
} from "@/i18n/localized-content";
import { getCmsOwnedPropertySlugs } from "@/cms/property-ownership";

import { localizeProperty } from "./localizeProperty";
import snapshot from "./property-content.generated.json";

export type PropertyType = "hotel" | "service-apartment";

export type PropertyImage = {
  alt: string;
  focalX?: number;
  focalY?: number;
  url: string;
};

export type RelatedPropertyIdentity = {
  propertyType: PropertyType;
  slug: string;
};

export type { PropertyDetailBlock };

export type PropertyDetailBlockShape =
  | {
      level: 3 | 4;
      type: "heading";
    }
  | {
      hasLead: boolean;
      type: "paragraph";
    }
  | {
      itemHasLead: boolean[];
      ordered: boolean;
      type: "list";
    };

export type PropertyFacts = {
  actionMode: PropertyContent["actionMode"];
  contentShape: {
    detailBlocks: PropertyDetailBlockShape[];
    faqCount: number;
    surroundingsItemCounts: number[];
  };
  featureGroupItemIcons: string[][];
  floorPlanImages: string[];
  galleryImageUrls?: string[];
  googleReviewsUrl: string;
  heroImageFocalPoints?: Array<{
    x: number;
    y: number;
  }>;
  heroImageUrls: string[];
  mapEmbedUrl: string;
  propertyType: PropertyType;
  relatedProperties?: RelatedPropertyIdentity[];
  roomTypes: Array<{
    featureCount: number;
    imageUrls: string[];
  }>;
  seoImage: string;
  slug: string;
  sourceName: string;
  sourceUrl: string;
  testimonials: Array<{
    author: string;
    rating: number;
  }>;
};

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
  galleryImages: PropertyImage[];
  heroImages: PropertyImage[];
  mapEmbedUrl: string;
  name: string;
  propertyType: PropertyType;
  relatedProperties: RelatedPropertyIdentity[];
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
    rating: number | null;
  }>;
};

const properties: PropertyFacts[] = (
  snapshot.properties as PropertyFacts[]
).map((property) => {
  return {
    ...property,
    actionMode: parseActionMode(property.actionMode),
    contentShape: {
      detailBlocks: property.contentShape.detailBlocks.map(
        parsePropertyDetailBlockShape,
      ),
      faqCount: parseItemCount(
        property.contentShape.faqCount,
        `${property.slug} FAQs`,
      ),
      surroundingsItemCounts:
        property.contentShape.surroundingsItemCounts.map((count, index) =>
          parseItemCount(
            count,
            `${property.slug} surroundings group ${index + 1}`,
          ),
        ),
    },
    propertyType: parsePropertyType(property.propertyType),
    heroImageFocalPoints: parseHeroImageFocalPoints(
      "heroImageFocalPoints" in property
        ? property.heroImageFocalPoints
        : undefined,
      property.heroImageUrls.length,
      property.slug,
    ),
    relatedProperties: parseRelatedProperties(
      "relatedProperties" in property ? property.relatedProperties : undefined,
      property.slug,
    ),
    roomTypes: property.roomTypes.map(
      (room: PropertyFacts["roomTypes"][number], index) => ({
        ...room,
        featureCount: parseItemCount(
          room.featureCount,
          `${property.slug} room type ${index + 1} features`,
        ),
      }),
    ),
  };
});

const propertyBySlug = new Map(
  properties.map((property) => [property.slug, property]),
);

if (propertyBySlug.size !== properties.length) {
  throw new Error("Property slugs must be unique");
}

if (propertyDetailsContentSlugs.length !== properties.length) {
  throw new Error(
    "Property facts and localized details must contain the same slugs",
  );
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
  const localizedProperty = localizedPropertyBySlug.get(slug);
  if (!localizedProperty) {
    return;
  }

  const property = getLocalizedContent(localizedProperty, locale);

  return property.propertyType === propertyType ? property : undefined;
}

export function getPropertyPath(property: PropertyContent) {
  const directory =
    property.propertyType === "hotel" ? "hotels" : "service-apartments";

  return `/${directory}/${property.slug}/`;
}

export function getSnapshotPropertyParams(propertyType: PropertyType) {
  return properties
    .filter((property) => property.propertyType === propertyType)
    .map(({ slug }) => ({ slug }));
}

export function getPropertyParams(propertyType: PropertyType) {
  return [
    ...getSnapshotPropertyParams(propertyType),
    ...getCmsOwnedPropertySlugs(propertyType).map((slug) => ({ slug })),
  ];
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

function parseRelatedProperties(
  value: unknown,
  slug: string,
): RelatedPropertyIdentity[] {
  if (value === undefined) {
    return [];
  }

  if (!Array.isArray(value)) {
    throw new Error(`${slug} related properties must be an array`);
  }

  return value.map((related, index) => {
    if (!isRecord(related) || typeof related.slug !== "string") {
      throw new Error(`${slug} related property ${index + 1} is invalid`);
    }

    if (typeof related.propertyType !== "string") {
      throw new Error(
        `${slug} related property ${index + 1} type is invalid`,
      );
    }

    return {
      propertyType: parsePropertyType(related.propertyType),
      slug: related.slug,
    };
  });
}

function parsePropertyDetailBlockShape(
  value: unknown,
): PropertyDetailBlockShape {
  if (!isRecord(value)) {
    throw new Error("Invalid property detail block shape.");
  }

  if (value.type === "heading") {
    if (value.level === 3 || value.level === 4) {
      return { level: value.level, type: "heading" };
    }

    throw new Error("Invalid property detail heading shape.");
  }

  if (value.type === "paragraph") {
    if (typeof value.hasLead === "boolean") {
      return { hasLead: value.hasLead, type: "paragraph" };
    }

    throw new Error("Invalid property detail paragraph shape.");
  }

  if (
    value.type === "list" &&
    typeof value.ordered === "boolean" &&
    Array.isArray(value.itemHasLead) &&
    value.itemHasLead.every((hasLead) => typeof hasLead === "boolean")
  ) {
    return {
      itemHasLead: value.itemHasLead,
      ordered: value.ordered,
      type: "list",
    };
  }

  throw new Error("Unknown property detail block shape.");
}

function parseItemCount(value: unknown, field: string) {
  if (
    typeof value !== "number" ||
    !Number.isSafeInteger(value) ||
    value < 0
  ) {
    throw new Error(`${field} count must be a non-negative integer`);
  }

  return value;
}

function parseHeroImageFocalPoints(
  value: unknown,
  imageCount: number,
  slug: string,
) {
  if (value === undefined) {
    return undefined;
  }

  if (!Array.isArray(value) || value.length !== imageCount) {
    throw new Error(`${slug} hero focal points must match its hero images`);
  }

  return value.map((point, index) => {
    if (
      !isRecord(point) ||
      typeof point.x !== "number" ||
      typeof point.y !== "number" ||
      point.x < 0 ||
      point.x > 100 ||
      point.y < 0 ||
      point.y > 100
    ) {
      throw new Error(`${slug} hero focal point ${index + 1} is invalid`);
    }

    return { x: point.x, y: point.y };
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
