import type { Property, Venue } from "../payload-types.ts";
import { mapCmsMedia, type PublicImage } from "./media-data.ts";

export type PublicVenue = {
  images: Readonly<Record<string, PublicImage>>;
  key: string;
  name: string;
  property: {
    mapEmbedUrl?: string | null;
    name: string;
    propertyType: Property["propertyType"];
    slug: string;
  };
  summary: string;
  venueType: Venue["venueType"];
};

export type VenueReference = {
  imageKey: string;
  venueKey: string;
};

export function mapCmsVenue(document: Venue): PublicVenue {
  const property = requireProperty(document.property, document.key);
  const images = Object.fromEntries(
    (document.images ?? []).map(({ image, key }) => [
      key,
      mapCmsMedia(image, `${document.key}:${key}`),
    ]),
  );

  if (Object.keys(images).length !== (document.images ?? []).length) {
    throw new Error(`${document.key}: Venue image keys must be unique`);
  }

  return {
    images,
    key: document.key,
    name: document.name,
    property: {
      mapEmbedUrl: property.mapEmbedUrl,
      name: property.name,
      propertyType: property.propertyType,
      slug: property.slug,
    },
    summary: document.summary?.trim() ?? "",
    venueType: document.venueType,
  };
}

export function getVenueImage(venue: PublicVenue, key: string) {
  const image = venue.images[key];
  if (!image) throw new Error(`${venue.key}: missing Venue image ${key}`);
  return image;
}

export function getVenueDisplayName(venue: PublicVenue) {
  return `${venue.name} — ${venue.property.name}`;
}

export function indexVenues(venues: readonly PublicVenue[]) {
  return new Map(venues.map((venue) => [venue.key, venue]));
}

export function resolveVenueReference(
  venues: ReadonlyMap<string, PublicVenue>,
  reference: VenueReference,
) {
  const venue = venues.get(reference.venueKey);
  if (!venue) return null;
  return { image: getVenueImage(venue, reference.imageKey), venue };
}

function requireProperty(value: Venue["property"], venueKey: string): Property {
  if (typeof value !== "object" || value === null) {
    throw new Error(`${venueKey}: Property relationship was not populated`);
  }
  return value;
}
