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
import {
  revalidateDeletedResourceDependency,
  revalidateResourceDependency,
} from "@/collections/hooks/revalidateResourcePage";

export const Faqs: CollectionConfig = {
  slug: "faqs",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["question", "key", "_status"],
    group: "Properties",
    useAsTitle: "question",
  },
  fields: [
    {
      name: "question",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "answer",
      type: "textarea",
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
