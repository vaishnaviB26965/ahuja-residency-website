import { APIError, type CollectionBeforeChangeHook } from "payload";

import type { Venue } from "../../payload-types.ts";

export const protectVenueIdentity: CollectionBeforeChangeHook<Venue> = ({
  data,
  operation,
  originalDoc,
}) => {
  if (
    operation === "update" &&
    originalDoc &&
    typeof data.key === "string" &&
    data.key !== originalDoc.key
  ) {
    throw new APIError(
      "A Venue key can change only through an approved content migration.",
      400,
    );
  }

  return data;
};
