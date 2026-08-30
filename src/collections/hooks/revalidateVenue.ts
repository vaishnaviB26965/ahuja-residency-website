import { revalidatePath, revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  Payload,
} from "payload";

import {
  getAllVenueRevalidationPaths,
  getVenueRevalidationPaths,
  VENUES_CACHE_TAG,
} from "@/cms/venue-revalidation";
import type { Media, Venue } from "@/payload-types";

function revalidateVenuePaths(paths: readonly string[], payload: Payload) {
  if (paths.length === 0) return;

  payload.logger.info(`Revalidating Venue output: ${paths.join(", ")}`);
  revalidateTag(VENUES_CACHE_TAG, { expire: 0 });
  for (const path of paths) revalidatePath(path);
}

export const revalidateVenue: CollectionAfterChangeHook<Venue> = ({
  doc,
  previousDoc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateVenuePaths(
      getVenueRevalidationPaths(doc, previousDoc),
      payload,
    );
  }
  return doc;
};

export const revalidateDeletedVenue: CollectionAfterDeleteHook<Venue> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateVenuePaths(getVenueRevalidationPaths(doc), payload);
  }
  return doc;
};

export const revalidateVenueMedia: CollectionAfterChangeHook<Media> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateVenuePaths(getAllVenueRevalidationPaths(), payload);
  }
  return doc;
};

export const revalidateDeletedVenueMedia: CollectionAfterDeleteHook<Media> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateVenuePaths(getAllVenueRevalidationPaths(), payload);
  }
  return doc;
};
