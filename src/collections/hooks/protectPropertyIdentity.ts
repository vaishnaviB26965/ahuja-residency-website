import { APIError, type CollectionBeforeChangeHook } from "payload";

import { changesPropertyIdentity } from "../../cms/property-routes.ts";
import type { Property } from "../../payload-types.ts";

export const protectPropertyIdentity: CollectionBeforeChangeHook<Property> = ({
  data,
  originalDoc,
}) => {
  if (
    originalDoc &&
    changesPropertyIdentity(originalDoc, {
      propertyType: data.propertyType,
      slug: data.slug,
    })
  ) {
    throw new APIError(
      "A Property slug and type can change only through an approved URL migration.",
      400,
    );
  }

  return data;
};
