import "server-only";

import { cache } from "react";

import {
  getPropertyListingsContent,
  localizePropertyListings,
  type PropertyListingSource,
} from "@/content/property-listings";
import { getCmsOwnedPropertySlugs } from "@/cms/property-ownership";
import {
  mergePropertyListings,
  type OrderedPropertyListing,
  type RelatedPropertyListing,
  resolveRelatedPropertyListings,
} from "@/cms/property-listing-data";
import { queryPublishedPropertyListings } from "@/cms/queries/property-listings";
import type { Locale } from "@/i18n/locales";

import { hotels } from "../hotels/data";
import { serviceApartments } from "../service-apartments/data";
import type { PropertyType, RelatedPropertyIdentity } from "./propertyContent";

export const getPropertyListings = cache(
  async (locale: Locale, propertyType: PropertyType) => {
    const source = propertyType === "hotel" ? hotels : serviceApartments;
    const copy = getPropertyListingsContent(locale);
    const localizedCopy =
      propertyType === "hotel"
        ? copy.hotels.listings
        : copy.serviceApartments.listings;
    const snapshotListings: OrderedPropertyListing[] = localizePropertyListings(
      source.map((listing, index) => ({
        ...listing,
        sortOrder: getSourceSortOrder(listing, index),
      })),
      localizedCopy,
    );
    const cmsOwnedSlugs = getCmsOwnedPropertySlugs(propertyType);
    const cmsListings = await queryPublishedPropertyListings(
      locale,
      propertyType,
      cmsOwnedSlugs,
    );

    return mergePropertyListings(
      snapshotListings,
      cmsListings,
      cmsOwnedSlugs,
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

function getSourceSortOrder(
  listing: PropertyListingSource,
  fallback: number,
) {
  return listing.sortOrder ?? fallback;
}
