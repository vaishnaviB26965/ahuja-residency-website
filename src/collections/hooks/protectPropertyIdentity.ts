import { APIError, type CollectionBeforeChangeHook } from "payload";

import { changesCmsOwnedPropertyIdentity } from "../../cms/property-ownership.ts";
import type { Property } from "../../payload-types.ts";

export const protectCmsOwnedPropertyIdentity: CollectionBeforeChangeHook<
  Property
> = ({ data, originalDoc }) => {
  if (
    originalDoc &&
    changesCmsOwnedPropertyIdentity(originalDoc, {
      propertyType: data.propertyType,
      slug: data.slug,
    })
  ) {
    throw new APIError(
      "A CMS-owned Property slug and type can change only through an approved URL migration.",
      400,
    );
  }

  return data;
};
