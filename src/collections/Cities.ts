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

export const Cities: CollectionConfig = {
  slug: "cities",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["name", "slug", "_status"],
    group: "Properties",
    useAsTitle: "name",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "City name",
      localized: true,
      required: true,
    },
    {
      name: "slug",
      type: "text",
      admin: {
        description:
          "Stable lowercase identifier using letters, numbers, and hyphens only.",
      },
      required: true,
      unique: true,
      validate: validateSlug,
    },
    {
      name: "hotelArchiveSeo",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
        },
        {
          name: "description",
          type: "textarea",
          localized: true,
        },
      ],
      label: "Hotel archive SEO",
    },
    {
      name: "serviceApartmentArchiveSeo",
      type: "group",
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
        },
        {
          name: "description",
          type: "textarea",
          localized: true,
        },
      ],
      label: "Serviced apartment archive SEO",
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
