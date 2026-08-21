import "server-only";

import type { PropertyType } from "@/app/(frontend)/[locale]/_data/propertyContent";
import { getCmsPayload } from "@/cms/get-payload";
import {
  mapCmsPropertyListing,
  type OrderedPropertyListing,
} from "@/cms/property-listing-data";
import type { Locale } from "@/i18n/locales";

export async function queryPublishedPropertyListings(
  locale: Locale,
  propertyType: PropertyType,
  slugs: readonly string[],
): Promise<OrderedPropertyListing[]> {
  if (slugs.length === 0) {
    return [];
  }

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
        { slug: { in: [...slugs] } },
        { propertyType: { equals: propertyType } },
      ],
    },
  });

  return result.docs.map(mapCmsPropertyListing);
}
