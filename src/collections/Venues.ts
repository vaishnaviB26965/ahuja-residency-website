import type { CollectionBeforeValidateHook, CollectionConfig } from "payload";
import { APIError } from "payload";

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
import { getPreviewUrl } from "@/cms/preview-url";
import { protectVenueIdentity } from "@/collections/hooks/protectVenueIdentity";
import {
  revalidateDeletedVenue,
  revalidateVenue,
} from "@/collections/hooks/revalidateVenue";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

const venuePreviewPaths = {
  banquet: "/banquets/",
  "event-space": "/meetings/",
  meeting: "/meetings/",
  restaurant: "/food-beverages/",
} as const;

const validateVenueImages: CollectionBeforeValidateHook = ({ data }) => {
  if (!data || !Array.isArray(data.images)) return data;

  const keys = data.images.map((item) => item?.key).filter(Boolean);
  if (new Set(keys).size !== keys.length) {
    throw new APIError("Each Venue image key must be unique.", 400);
  }

  return data;
};

function getVenuePreviewPath(doc: Record<string, unknown>, locale: Locale) {
  const type = doc.venueType;
  return typeof type === "string" && type in venuePreviewPaths
    ? localizedPath(
        venuePreviewPaths[type as keyof typeof venuePreviewPaths],
        locale,
      )
    : null;
}

export const Venues: CollectionConfig = {
  slug: "venues",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["name", "venueType", "property", "_status"],
    group: "Dining and events",
    preview: (doc, { locale }) =>
      getPreviewUrl(getVenuePreviewPath(doc, locale as Locale)),
    useAsTitle: "name",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Venue",
          fields: [
            {
              name: "name",
              type: "text",
              localized: true,
              required: true,
            },
            {
              name: "key",
              type: "text",
              admin: {
                description:
                  "Stable internal key using lowercase letters, numbers, and hyphens.",
              },
              required: true,
              unique: true,
              validate: validateSlug,
            },
            {
              name: "venueType",
              type: "select",
              options: [
                { label: "Restaurant or café", value: "restaurant" },
                { label: "Banquet venue", value: "banquet" },
                { label: "Meeting venue", value: "meeting" },
                { label: "Other event space", value: "event-space" },
              ],
              required: true,
            },
            {
              name: "property",
              type: "relationship",
              relationTo: "properties",
              required: true,
            },
            {
              name: "summary",
              type: "textarea",
              localized: true,
            },
          ],
        },
        {
          label: "Media",
          fields: [
            {
              name: "images",
              type: "array",
              fields: [
                {
                  name: "key",
                  type: "text",
                  admin: {
                    description:
                      "Stable role used by a page, such as dining-card or location-card.",
                  },
                  required: true,
                  validate: validateSlug,
                },
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  required: true,
                },
              ],
              admin: {
                description:
                  "Optional for text-only location listings. Pages that show a photo still require the matching image role.",
              },
            },
          ],
        },
      ],
    },
    importSourceField(),
  ],
  hooks: {
    afterChange: [revalidateVenue],
    afterDelete: [revalidateDeletedVenue],
    beforeChange: [protectVenueIdentity, requireAdministratorToPublishCollection],
    beforeOperation: [requireAdministratorToRestoreCollectionVersion],
    beforeValidate: [validateVenueImages],
  },
  versions: { drafts: true },
};
