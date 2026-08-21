import "server-only";

import { getCmsPayload } from "@/cms/get-payload";
import {
  cmsOwnedProperties,
  type CmsOwnedProperty,
} from "@/cms/property-ownership";

export async function queryPublishedCmsOwnedProperties(): Promise<
  CmsOwnedProperty[]
> {
  if (cmsOwnedProperties.length === 0) {
    return [];
  }

  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "properties",
    depth: 0,
    draft: false,
    limit: cmsOwnedProperties.length,
    overrideAccess: false,
    pagination: false,
    select: {
      propertyType: true,
      slug: true,
    },
    where: {
      slug: {
        in: cmsOwnedProperties.map(({ slug }) => slug),
      },
    },
  });

  return result.docs.map(({ propertyType, slug }) => ({
    propertyType,
    slug,
  }));
}
