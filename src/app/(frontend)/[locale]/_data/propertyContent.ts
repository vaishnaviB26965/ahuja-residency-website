import {
  getPropertyPath,
  type PropertyType,
} from "@/cms/property-routes";

export { getPropertyPath, type PropertyType };

export type PropertyImage = {
  alt: string;
  title?: string;
  focalX?: number;
  focalY?: number;
  url: string;
};

export type RelatedPropertyIdentity = {
  propertyType: PropertyType;
  slug: string;
};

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
  summary: string;
  redesignOverview?: string;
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
