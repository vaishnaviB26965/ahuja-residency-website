import type { PropertyListing } from "@/content/property-listings";
import type {
  PropertyType,
  RelatedPropertyIdentity,
} from "@/app/(frontend)/[locale]/_data/propertyContent";
import type { Property } from "@/payload-types";

import { getPropertyCityFromSlug } from "../content/property-cities.ts";
import {
  mapCmsImage,
  requireCmsRelationship,
} from "./property-page-data.ts";
import { isCmsOwnedProperty } from "./property-ownership.ts";

export type OrderedPropertyListing = PropertyListing & {
  sortOrder: number;
};

export type RelatedPropertyListing = PropertyListing & {
  propertyType: PropertyType;
};

type ListingProperty = Pick<
  Property,
  | "city"
  | "homepageImage"
  | "listingAccessibleName"
  | "listingImage"
  | "listingTitle"
  | "name"
  | "slug"
  | "sortOrder"
>;

export function mapCmsPropertyListing(
  document: ListingProperty,
): OrderedPropertyListing {
  const city = requireCmsRelationship(document.city, "City");
  const accessibleName = document.listingAccessibleName?.trim();

  return {
    ...(accessibleName ? { accessibleName } : {}),
    city: getPropertyCityFromSlug(city.slug),
    ...(document.homepageImage
      ? {
          homepageImage: mapCmsImage(
            document.homepageImage,
            "Homepage image",
          ).url,
        }
      : {}),
    image: mapCmsImage(document.listingImage, "Listing image").url,
    slug: document.slug,
    sortOrder: document.sortOrder,
    title: document.listingTitle?.trim() || document.name,
  };
}

export function mergePropertyListings(
  snapshotListings: readonly OrderedPropertyListing[],
  cmsListings: readonly OrderedPropertyListing[],
  cmsOwnedSlugs: readonly string[],
): PropertyListing[] {
  const owned = new Set(cmsOwnedSlugs);
  return [...snapshotListings.filter(({ slug }) => !owned.has(slug)), ...cmsListings]
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map(({ accessibleName, city, homepageImage, image, slug, title }) => ({
      ...(accessibleName ? { accessibleName } : {}),
      city,
      ...(homepageImage ? { homepageImage } : {}),
      image,
      slug,
      title,
    }));
}

export function resolveRelatedPropertyListings(
  relatedProperties: readonly RelatedPropertyIdentity[],
  listingsByType: ReadonlyMap<PropertyType, readonly PropertyListing[]>,
): RelatedPropertyListing[] {
  const keys = relatedProperties.map(
    ({ propertyType, slug }) => `${propertyType}:${slug}`,
  );
  const duplicateKeys = keys.filter(
    (key, index) => keys.indexOf(key) !== index,
  );
  if (duplicateKeys.length > 0) {
    throw new Error(
      `Related properties contain duplicate identities: ${[...new Set(duplicateKeys)].join(", ")}`,
    );
  }

  const resolved: RelatedPropertyListing[] = [];
  for (const { propertyType, slug } of relatedProperties) {
    const listing = listingsByType
      .get(propertyType)
      ?.find((candidate) => candidate.slug === slug);
    if (!listing) {
      if (isCmsOwnedProperty(slug, propertyType)) {
        continue;
      }
      throw new Error(
        `Related property listing is missing: ${propertyType}:${slug}`,
      );
    }

    resolved.push({ ...listing, propertyType });
  }
  return resolved;
}
