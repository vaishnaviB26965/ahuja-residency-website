import snapshot from "./property-content.generated.json";

export type PropertyType = "hotel" | "service-apartment";

export type PropertyImage = {
  alt: string;
  url: string;
};

type PropertyDetailText = {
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

export function findProperty(slug: string, propertyType: PropertyType) {
  return properties.find(
    (property) =>
      property.slug === slug && property.propertyType === propertyType,
  );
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
