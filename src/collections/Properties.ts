import type {
  CollectionConfig,
  TextFieldSingleValidation,
} from "payload";

import {
  administrators,
  authenticated,
  authenticatedOrPublished,
  createDraftsOrPublishAsAdministrator,
  requireAdministratorToPublishCollection,
} from "@/cms/access";
import { getPreviewUrl } from "@/cms/preview-url";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

const validateSlug: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string") {
    return true;
  }

  return (
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ||
    "Use lowercase letters, numbers, and single hyphens only."
  );
};

function getPropertyPath(doc: Record<string, unknown>, locale: Locale) {
  if (typeof doc.slug !== "string") {
    return null;
  }

  if (doc.propertyType === "hotel") {
    return localizedPath(`/hotels/${doc.slug}`, locale);
  }

  if (doc.propertyType === "service-apartment") {
    return localizedPath(`/service-apartments/${doc.slug}`, locale);
  }

  return null;
}

export const Properties: CollectionConfig = {
  slug: "properties",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: administrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ["name", "propertyType", "city", "_status"],
    group: "Content",
    preview: (doc, { locale }) =>
      getPreviewUrl(getPropertyPath(doc, locale as Locale)),
    useAsTitle: "name",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Property name",
      localized: true,
      required: true,
    },
    {
      name: "slug",
      type: "text",
      admin: {
        description:
          "Lowercase URL text using letters, numbers, and hyphens only.",
      },
      required: true,
      unique: true,
      validate: validateSlug,
    },
    {
      name: "propertyType",
      type: "select",
      label: "Property type",
      options: [
        {
          label: "Hotel",
          value: "hotel",
        },
        {
          label: "Serviced apartment",
          value: "service-apartment",
        },
      ],
      required: true,
    },
    {
      name: "city",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "summary",
      type: "textarea",
      admin: {
        description:
          "A short introduction shown near the property name on the public page.",
      },
      label: "Short summary",
      localized: true,
      maxLength: 320,
      required: true,
    },
  ],
  hooks: {
    beforeChange: [requireAdministratorToPublishCollection],
  },
  versions: {
    drafts: true,
  },
};
