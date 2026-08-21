import type { CollectionConfig } from "payload";

import {
  administrators,
  authenticated,
  authenticatedField,
  authenticatedOrPublished,
  createDraftsOrPublishAsAdministrator,
  requireAdministratorToPublishCollection,
} from "@/cms/access";
import { importSourceField, validateSlug } from "@/cms/fields";
import {
  revalidateDeletedPropertyDependency,
  revalidatePropertyDependency,
} from "@/collections/hooks/revalidatePropertyDependencies";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: administrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: authenticated,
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
    afterChange: [revalidatePropertyDependency],
    afterDelete: [revalidateDeletedPropertyDependency],
    beforeChange: [requireAdministratorToPublishCollection],
  },
  versions: {
    drafts: true,
  },
};
