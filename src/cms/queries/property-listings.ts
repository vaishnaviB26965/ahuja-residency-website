import "server-only";

import { unstable_cache } from "next/cache";

import type { PropertyType } from "@/app/(frontend)/[locale]/_data/propertyContent";
import { getCmsPayload } from "@/cms/get-payload";
import {
  mapCmsPropertyListing,
  type OrderedPropertyListing,
} from "@/cms/property-listing-data";
import {
  getPropertyListingsCacheScope,
  PROPERTY_LISTINGS_CACHE_TAG,
} from "@/cms/property-revalidation";
import type { Locale } from "@/i18n/locales";

const queryCachedPublishedPropertyListings = unstable_cache(
  async (
    locale: Locale,
    propertyType: PropertyType,
    slugs: string[],
  ): Promise<OrderedPropertyListing[]> => {
    const payload = await getCmsPayload();
    const result = await payload.find({
      collection: "properties",
      depth: 1,
      draft: false,
      fallbackLocale: false,
      limit: slugs.length,
      locale,
      overrideAccess: false,
      pagination: false,
      select: {
        city: true,
        homepageImage: true,
        listingAccessibleName: true,
        listingImage: true,
        listingTitle: true,
        name: true,
        slug: true,
        sortOrder: true,
      },
      sort: "sortOrder",
      where: {
        and: [
          { slug: { in: slugs } },
          { propertyType: { equals: propertyType } },
        ],
      },
    });

    return result.docs.map(mapCmsPropertyListing);
  },
  [PROPERTY_LISTINGS_CACHE_TAG, getPropertyListingsCacheScope()],
  {
    revalidate: false,
    tags: [PROPERTY_LISTINGS_CACHE_TAG],
  },
);

export async function queryPublishedPropertyListings(
  locale: Locale,
  propertyType: PropertyType,
  slugs: readonly string[],
): Promise<OrderedPropertyListing[]> {
  if (slugs.length === 0) {
    return [];
  }

  return queryCachedPublishedPropertyListings(locale, propertyType, [...slugs]);
}
