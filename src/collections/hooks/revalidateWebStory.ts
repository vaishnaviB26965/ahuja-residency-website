import { revalidatePath, revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  Payload,
} from "payload";

import {
  getAllWebStoryRevalidationPaths,
  getWebStoryRevalidationPaths,
  WEB_STORIES_CACHE_TAG,
  WEB_STORY_DETAIL_REVALIDATION_PATTERN,
} from "@/cms/web-story-revalidation";
import type { Media, WebStory } from "@/payload-types";

function revalidateWebStoryPaths(paths: readonly string[], payload: Payload) {
  if (paths.length === 0) return;

  payload.logger.info(`Revalidating Web Story output: ${paths.join(", ")}`);
  revalidateTag(WEB_STORIES_CACHE_TAG, { expire: 0 });
  for (const path of paths) revalidatePath(path);
  revalidatePath(WEB_STORY_DETAIL_REVALIDATION_PATTERN, "page");
}

export const revalidateWebStory: CollectionAfterChangeHook<WebStory> = ({
  doc,
  previousDoc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateWebStoryPaths(
      getWebStoryRevalidationPaths(doc, previousDoc),
      payload,
    );
  }
  return doc;
};

export const revalidateDeletedWebStory: CollectionAfterDeleteHook<WebStory> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateWebStoryPaths(getWebStoryRevalidationPaths(doc), payload);
  }
  return doc;
};

export const revalidateWebStoryMedia: CollectionAfterChangeHook<Media> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateWebStoryPaths(getAllWebStoryRevalidationPaths(), payload);
  }
  return doc;
};

export const revalidateDeletedWebStoryMedia: CollectionAfterDeleteHook<Media> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidateWebStoryPaths(getAllWebStoryRevalidationPaths(), payload);
  }
  return doc;
};
