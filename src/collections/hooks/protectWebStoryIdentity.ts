import { APIError, type CollectionBeforeChangeHook } from "payload";

import { changesWebStoryIdentity } from "../../cms/web-story-routes.ts";
import type { WebStory } from "../../payload-types.ts";

export const protectWebStoryIdentity: CollectionBeforeChangeHook<WebStory> = ({
  data,
  operation,
  originalDoc,
}) => {
  if (
    operation === "update" &&
    originalDoc &&
    changesWebStoryIdentity(originalDoc, data)
  ) {
    throw new APIError(
      "A Web Story slug can change only through an approved URL migration.",
      400,
    );
  }

  return data;
};
