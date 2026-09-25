import "server-only";

import { unstable_cache } from "next/cache";

import type { PropertyType } from "@/app/(frontend)/[locale]/_data/propertyContent";
import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";
import {
  mapCmsPropertyListing,
  type OrderedPropertyListing,
} from "@/cms/property-listing-data";
import {
  getPropertyListingsCacheScope,
  PROPERTY_LISTINGS_CACHE_TAG,
} from "@/cms/property-revalidation";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import type { Locale } from "@/i18n/locales";
import type { User } from "@/payload-types";

async function queryPropertyListingsFromPayload(
  locale: Locale,
  propertyType: PropertyType,
  slugs: string[],
  draft: boolean,
  user?: User,
): Promise<OrderedPropertyListing[]> {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "properties",
    depth: 1,
    draft,
    fallbackLocale: false,
    limit: 1000,
    locale,
    overrideAccess: Boolean(user),
    pagination: false,
    select: {
      city: true,
      homepageImage: true,
      redesignHomepageImage: true,
      listingAccessibleName: true,
      listingImage: true,
      listingTitle: true,
      name: true,
      slug: true,
      sortOrder: true,
      summary: true,
      redesignSummary: true,
      redesignListingImage: true,
    },
    sort: "sortOrder",
    user,
    where: {
      and: [
        { propertyType: { equals: propertyType } },
        { slug: { in: slugs } },
      ],
    },
  });

  return result.docs.map(mapCmsPropertyListing);
}

const queryCachedPublishedPropertyListings = unstable_cache(
  async (
    locale: Locale,
    propertyType: PropertyType,
    slugs: string[],
  ): Promise<OrderedPropertyListing[]> => {
    return queryPropertyListingsFromPayload(
      locale,
      propertyType,
      slugs,
      false,
    );
  },
  [PROPERTY_LISTINGS_CACHE_TAG, getPropertyListingsCacheScope()],
  {
    revalidate: false,
    tags: [PROPERTY_LISTINGS_CACHE_TAG],
  },
);

export async function queryPropertyListings(
  locale: Locale,
  propertyType: PropertyType,
  slugs: readonly string[],
): Promise<OrderedPropertyListing[]> {
  if (slugs.length === 0) {
    return [];
  }

  const requested = [...slugs];
  const user = await getCmsPreviewUser();
  if (user) {
    return queryPropertyListingsFromPayload(
      locale,
      propertyType,
      requested,
      true,
      user,
    );
  }

  return isProductionDeployment()
    ? queryCachedPublishedPropertyListings(locale, propertyType, requested)
    : queryPropertyListingsFromPayload(locale, propertyType, requested, false);
}
