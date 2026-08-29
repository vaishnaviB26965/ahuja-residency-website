import { revalidatePath, revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  Payload,
} from "payload";

import {
  getAllPostRevalidationPaths,
  getPostRevalidationPaths,
  POST_DETAIL_REVALIDATION_PATTERNS,
  POSTS_CACHE_TAG,
} from "@/cms/post-revalidation";
import type { Post } from "@/payload-types";

export function revalidatePostPaths(paths: readonly string[], payload: Payload) {
  if (paths.length === 0) return;

  payload.logger.info(`Revalidating Post output: ${paths.join(", ")}`);
  revalidateTag(POSTS_CACHE_TAG, { expire: 0 });

  for (const path of paths) revalidatePath(path);
  for (const pattern of POST_DETAIL_REVALIDATION_PATTERNS) {
    revalidatePath(pattern, "page");
  }
}

export const revalidatePost: CollectionAfterChangeHook<Post> = ({
  doc,
  previousDoc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidatePostPaths(getPostRevalidationPaths(doc, previousDoc), payload);
  }

  return doc;
};

export const revalidateDeletedPost: CollectionAfterDeleteHook<Post> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidatePostPaths(getPostRevalidationPaths(doc), payload);
  }

  return doc;
};

export const revalidatePostMedia: CollectionAfterChangeHook = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidatePostPaths(getAllPostRevalidationPaths(), payload);
  }

  return doc;
};

export const revalidateDeletedPostMedia: CollectionAfterDeleteHook = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidatePostPaths(getAllPostRevalidationPaths(), payload);
  }

  return doc;
};
