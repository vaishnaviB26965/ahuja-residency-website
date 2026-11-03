import { revalidatePath, revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  Payload,
} from "payload";

import {
  PROPERTY_DETAIL_REVALIDATION_PATTERNS,
  getPropertyRevalidationPaths,
  PROPERTY_LISTINGS_CACHE_TAG,
} from "@/cms/property-revalidation";
import { RESOURCE_PAGES_CACHE_TAG } from "@/cms/resource-page-revalidation";
import { VENUES_CACHE_TAG } from "@/cms/venue-revalidation";
import type { Property } from "@/payload-types";

export function revalidatePropertyPaths(
  paths: readonly string[],
  payload: Payload,
) {
  if (paths.length === 0) {
    return;
  }

  payload.logger.info(`Revalidating Property output: ${paths.join(", ")}`);
  revalidateTag(PROPERTY_LISTINGS_CACHE_TAG, { expire: 0 });
  revalidateTag(RESOURCE_PAGES_CACHE_TAG, { expire: 0 });
  revalidateTag(VENUES_CACHE_TAG, { expire: 0 });

  for (const path of paths) {
    revalidatePath(path);
  }

  // Concrete URLs refresh listing, search, home, and city output. The route
  // patterns also expire every pre-rendered property-detail variant, including
  // locale paths reached through the public English rewrite.
  for (const pattern of PROPERTY_DETAIL_REVALIDATION_PATTERNS) {
    revalidatePath(pattern, "page");
  }
}

export const revalidateProperty: CollectionAfterChangeHook<Property> = ({
  doc,
  previousDoc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidatePropertyPaths(
      getPropertyRevalidationPaths(doc, previousDoc),
      payload,
    );
  }

  return doc;
};

export const revalidateDeletedProperty: CollectionAfterDeleteHook<Property> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidatePropertyPaths(getPropertyRevalidationPaths(doc), payload);
  }

  return doc;
};
