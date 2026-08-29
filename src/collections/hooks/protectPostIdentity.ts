import { APIError, type CollectionBeforeChangeHook } from "payload";

import { changesPostIdentity } from "../../cms/post-routes.ts";
import type { Post } from "../../payload-types.ts";

export const protectPostIdentity: CollectionBeforeChangeHook<Post> = ({
  data,
  operation,
  originalDoc,
}) => {
  if (
    operation === "update" &&
    originalDoc &&
    changesPostIdentity(originalDoc, data)
  ) {
    throw new APIError(
      "A Post slug and type can change only through an approved URL migration.",
      400,
    );
  }

  return data;
};
