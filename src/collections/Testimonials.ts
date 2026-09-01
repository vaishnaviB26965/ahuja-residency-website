import type { CollectionConfig } from "payload";

import {
  authenticated,
  authenticatedField,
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
import {
  revalidateDeletedResourceDependency,
  revalidateResourceDependency,
} from "@/collections/hooks/revalidateResourcePage";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["author", "rating", "_status"],
    group: "Properties",
    useAsTitle: "author",
  },
  fields: [
    {
      name: "author",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "quote",
      type: "textarea",
      localized: true,
      required: true,
    },
    {
      name: "location",
      type: "text",
      admin: {
        description: "Optional public location shown with the attribution.",
      },
      localized: true,
    },
    {
      name: "rating",
      type: "number",
      admin: {
        description:
          "Optional. Add only when the rating and its public use have an approved source.",
      },
      max: 5,
      min: 1,
    },
    {
      name: "evidenceNotes",
      type: "textarea",
      access: {
        read: authenticatedField,
      },
      admin: {
        description:
          "Internal source and approval notes. Never shown on the public site.",
      },
      label: "Evidence and approval notes",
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
    importSourceField(),
  ],
  hooks: {
    afterChange: [revalidatePropertyDependency, revalidateResourceDependency],
    afterDelete: [
      revalidateDeletedPropertyDependency,
      revalidateDeletedResourceDependency,
    ],
    beforeChange: [requireAdministratorToPublishCollection],
    beforeOperation: [requireAdministratorToRestoreCollectionVersion],
  },
  versions: {
    drafts: true,
  },
};
