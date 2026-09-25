import type { PropertyListing } from "../content/property-listings/index.ts";
import type {
  PropertyType,
  RelatedPropertyIdentity,
} from "../app/(frontend)/[locale]/_data/propertyContent.ts";
import type { Property } from "../payload-types.ts";

import { getPropertyCityFromSlug } from "../content/property-cities.ts";
import { mapCmsMedia } from "./media-data.ts";
import { requireCmsRelationship } from "./property-page-data.ts";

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
  | "redesignHomepageImage"
  | "listingAccessibleName"
  | "listingImage"
  | "listingTitle"
  | "name"
  | "slug"
  | "sortOrder"
  | "summary"
  | "redesignSummary"
  | "redesignListingImage"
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
          homepageImage: mapCmsMedia(
            document.homepageImage,
            "Homepage image",
          ).url,
        }
      : {}),
    ...(document.redesignHomepageImage
      ? {
          redesignHomepageImage: mapCmsMedia(
            document.redesignHomepageImage,
            "New design homepage image",
          ).url,
        }
      : {}),
    image: mapCmsMedia(document.listingImage, "Listing image").url,
    slug: document.slug,
    sortOrder: document.sortOrder,
    summary: document.summary,
    ...(document.redesignSummary?.trim() ? { redesignSummary: document.redesignSummary } : {}),
    ...(document.redesignListingImage ? { redesignListingImage: mapCmsMedia(document.redesignListingImage, "New design listing image").url } : {}),
    title: document.listingTitle?.trim() || document.name,
  };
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
      continue;
    }

    resolved.push({ ...listing, propertyType });
  }
  return resolved;
}
