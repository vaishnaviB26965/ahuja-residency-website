import { APIError, type CollectionBeforeChangeHook } from "payload";

import { changesResourcePageIdentity } from "../../cms/resource-page-routes.ts";
import type { Page } from "../../payload-types.ts";

export const protectResourcePageIdentity: CollectionBeforeChangeHook<Page> = ({
  data,
  operation,
  originalDoc,
}) => {
  if (
    operation === "update" &&
    originalDoc &&
    changesResourcePageIdentity(originalDoc, data)
  ) {
    throw new APIError(
      "A Resource page identity can change only through an approved URL migration.",
      400,
    );
  }

  return data;
};
