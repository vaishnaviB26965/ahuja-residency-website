import "server-only";

import { getCmsPayload } from "@/cms/get-payload";
import type { PropertyIdentity } from "@/cms/property-routes";

export async function queryPublishedProperties(
  publicProperties: readonly PropertyIdentity[],
): Promise<PropertyIdentity[]> {
  if (publicProperties.length === 0) {
    return [];
  }

  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "properties",
    depth: 0,
    draft: false,
    limit: publicProperties.length,
    overrideAccess: false,
    pagination: false,
    select: {
      propertyType: true,
      slug: true,
    },
    where: {
      slug: {
        in: publicProperties.map(({ slug }) => slug),
      },
    },
  });

  return result.docs.map(({ propertyType, slug }) => ({
    propertyType,
    slug,
  }));
}
