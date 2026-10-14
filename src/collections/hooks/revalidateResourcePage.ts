import { revalidatePath, revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  Payload,
} from "payload";

import {
  getAllResourcePageRevalidationPaths,
  getResourcePageRevalidationPaths,
  RESOURCE_PAGES_CACHE_TAG,
} from "@/cms/resource-page-revalidation";
import type { Faq, Media, Page, Testimonial } from "@/payload-types";

export function revalidateResourcePagePaths(
  paths: readonly string[],
  payload: Payload,
) {
  if (paths.length === 0) return;

  payload.logger.info(`Revalidating Resource output: ${paths.join(", ")}`);
  revalidateTag(RESOURCE_PAGES_CACHE_TAG, { expire: 0 });
  for (const path of paths) revalidatePath(path);
}

export const revalidateResourcePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateResourcePagePaths(
      getResourcePageRevalidationPaths(doc, previousDoc),
      payload,
    );
  }
  return doc;
};

export const revalidateDeletedResourcePage: CollectionAfterDeleteHook<Page> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateResourcePagePaths(getResourcePageRevalidationPaths(doc), payload);
  }
  return doc;
};

type ResourceDependency = Faq | Testimonial;

export const revalidateResourceDependency: CollectionAfterChangeHook<
  ResourceDependency
> = ({ doc, previousDoc, req: { context, payload } }) => {
  if (
    !context.disableRevalidate &&
    (doc._status === "published" || previousDoc?._status === "published")
  ) {
    revalidateResourcePagePaths(getAllResourcePageRevalidationPaths(), payload);
  }
  return doc;
};

export const revalidateDeletedResourceDependency: CollectionAfterDeleteHook<
  ResourceDependency
> = ({ doc, req: { context, payload } }) => {
  if (!context.disableRevalidate && doc._status === "published") {
    revalidateResourcePagePaths(getAllResourcePageRevalidationPaths(), payload);
  }
  return doc;
};

export const revalidateResourceMedia: CollectionAfterChangeHook<Media> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateResourcePagePaths(getAllResourcePageRevalidationPaths(), payload);
  }
  return doc;
};

export const revalidateDeletedResourceMedia: CollectionAfterDeleteHook<Media> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateResourcePagePaths(getAllResourcePageRevalidationPaths(), payload);
  }
  return doc;
};

export const revalidateResourceSiteSettings: GlobalAfterChangeHook = ({
  doc,
  previousDoc,
  req: { context, payload },
}) => {
  if (
    !context.disableRevalidate &&
    (doc._status === "published" || previousDoc?._status === "published")
  ) {
    revalidateResourcePagePaths([...getAllResourcePageRevalidationPaths(), "/en/hotels", "/ja/hotels"], payload);
  }
  return doc;
};
