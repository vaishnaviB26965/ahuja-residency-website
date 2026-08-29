import "server-only";

import { cache } from "react";

import {
  type RelatedPropertyListing,
  resolveRelatedPropertyListings,
} from "@/cms/property-listing-data";
import { queryPublishedPropertyListings } from "@/cms/queries/property-listings";
import type { Locale } from "@/i18n/locales";
import { getPublicPropertySlugs } from "@/i18n/public-property-routes";

import type { PropertyType, RelatedPropertyIdentity } from "./propertyContent";

export const getPropertyListings = cache(
  async (locale: Locale, propertyType: PropertyType) => {
    return queryPublishedPropertyListings(
      locale,
      propertyType,
      await getPublicPropertySlugs(propertyType),
    );
  },
);

export async function getRelatedPropertyListings(
  locale: Locale,
  relatedProperties: readonly RelatedPropertyIdentity[],
): Promise<RelatedPropertyListing[]> {
  if (relatedProperties.length === 0) {
    return [];
  }

  const requestedTypes = [
    ...new Set(relatedProperties.map(({ propertyType }) => propertyType)),
  ];
  const listingsByType = new Map(
    await Promise.all(
      requestedTypes.map(async (propertyType) => [
        propertyType,
        await getPropertyListings(locale, propertyType),
      ] as const),
    ),
  );

  return resolveRelatedPropertyListings(relatedProperties, listingsByType);
}
