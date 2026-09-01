import type { CollectionConfig } from "payload";

import {
  authenticated,
  authenticatedOrPublished,
  createDraftsOrPublishAsAdministrator,
  releaseAdministrators,
  requireAdministratorToPublishCollection,
  requireAdministratorToRestoreCollectionVersion,
  updateDraftsOrManagePublishedContent,
} from "@/cms/access";
import { importSourceField, validateSlug } from "@/cms/fields";
import {
  revalidateDeletedPropertyDependency,
  revalidatePropertyDependency,
} from "@/collections/hooks/revalidatePropertyDependencies";

export const Amenities: CollectionConfig = {
  slug: "amenities",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["name", "category", "_status"],
    group: "Properties",
    useAsTitle: "name",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Amenity name",
      localized: true,
      required: true,
    },
    {
      name: "key",
      type: "text",
      admin: {
        description:
          "Stable lowercase identifier used to reconcile imports and relationships.",
      },
      required: true,
      unique: true,
      validate: validateSlug,
    },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Featured", value: "featured" },
        { label: "Property", value: "property" },
        { label: "Room", value: "room" },
        { label: "Safety and infrastructure", value: "safety" },
      ],
      required: true,
    },
    {
      name: "icon",
      type: "upload",
      admin: {
        description:
          "Optional approved raster icon. SVG sources are converted during import rather than served directly.",
      },
      relationTo: "media",
    },
    importSourceField(),
  ],
  hooks: {
    afterChange: [revalidatePropertyDependency],
    afterDelete: [revalidateDeletedPropertyDependency],
    beforeChange: [requireAdministratorToPublishCollection],
    beforeOperation: [requireAdministratorToRestoreCollectionVersion],
  },
  versions: {
    drafts: true,
  },
};
