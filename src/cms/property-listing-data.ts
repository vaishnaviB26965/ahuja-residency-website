import type { PropertyListing } from "@/content/property-listings";
import type {
  PropertyType,
  RelatedPropertyIdentity,
} from "@/app/(frontend)/[locale]/_data/propertyContent";
import type { Property } from "@/payload-types";

import {
  mapCmsImage,
  requireCmsRelationship,
} from "./property-page-data.ts";

export type OrderedPropertyListing = PropertyListing & {
  sortOrder: number;
};

export type RelatedPropertyListing = PropertyListing & {
  propertyType: PropertyType;
};

type ListingProperty = Pick<
  Property,
  | "city"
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
    city: city.name,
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
  const cmsBySlug = new Map(cmsListings.map((listing) => [listing.slug, listing]));
  const missing = cmsOwnedSlugs.filter((slug) => !cmsBySlug.has(slug));

  if (missing.length > 0) {
    throw new Error(`Published CMS property listings are missing: ${missing.join(", ")}`);
  }

  const owned = new Set(cmsOwnedSlugs);
  return [...snapshotListings.filter(({ slug }) => !owned.has(slug)), ...cmsListings]
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map(({ accessibleName, city, image, slug, title }) => ({
      ...(accessibleName ? { accessibleName } : {}),
      city,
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

  return relatedProperties.map(({ propertyType, slug }) => {
    const listing = listingsByType
      .get(propertyType)
      ?.find((candidate) => candidate.slug === slug);
    if (!listing) {
      throw new Error(
        `Related property listing is missing: ${propertyType}:${slug}`,
      );
    }

    return { ...listing, propertyType };
  });
}
