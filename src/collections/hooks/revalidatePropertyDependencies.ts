import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
} from "payload";

import {
  getOwnedPropertyRevalidationPaths,
  getVersionedDependencyRevalidationPaths,
} from "@/cms/property-revalidation";
import { revalidatePropertyPaths } from "@/collections/hooks/revalidateProperty";
import type { Amenity, City, Faq, Media, Testimonial } from "@/payload-types";

type VersionedPropertyDependency = Amenity | City | Faq | Testimonial;

export const revalidatePropertyDependency: CollectionAfterChangeHook<
  VersionedPropertyDependency
> = ({ doc, previousDoc, req: { context, payload } }) => {
  if (!context.disableRevalidate) {
    revalidatePropertyPaths(
      getVersionedDependencyRevalidationPaths(doc, previousDoc),
      payload,
    );
  }

  return doc;
};

export const revalidateDeletedPropertyDependency: CollectionAfterDeleteHook<
  VersionedPropertyDependency
> = ({ doc, req: { context, payload } }) => {
  if (!context.disableRevalidate) {
    revalidatePropertyPaths(
      getVersionedDependencyRevalidationPaths(doc),
      payload,
    );
  }

  return doc;
};

export const revalidatePropertyMedia: CollectionAfterChangeHook<Media> = ({
  doc,
  req: { context, payload },
}) => {
  if (!context.disableRevalidate) {
    revalidatePropertyPaths(getOwnedPropertyRevalidationPaths(), payload);
  }

  return doc;
};

export const revalidateDeletedPropertyMedia: CollectionAfterDeleteHook<Media> =
  ({ doc, req: { context, payload } }) => {
    if (!context.disableRevalidate) {
      revalidatePropertyPaths(getOwnedPropertyRevalidationPaths(), payload);
    }

    return doc;
  };
