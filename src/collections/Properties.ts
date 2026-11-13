import type {
  Block,
  CollectionConfig,
  SelectFieldSingleValidation,
  TextFieldSingleValidation,
} from "payload";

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
import { getPropertyPhotoTitleFilter } from "@/cms/property-photo-titles";
import { getPreviewUrl } from "@/cms/preview-url";
import { validateGoogleMapsUrl } from "@/cms/google-maps-url";
import { protectPropertyIdentity } from "@/collections/hooks/protectPropertyIdentity";
import {
  revalidateDeletedProperty,
  revalidateProperty,
} from "@/collections/hooks/revalidateProperty";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

const validateGoogleUrl: TextFieldSingleValidation = validateGoogleMapsUrl;

const validateBookingProvider: SelectFieldSingleValidation = (
  value,
  { siblingData },
) =>
  getSiblingValue(siblingData, "mode") !== "booking" ||
  value === "bookmystay" ||
  value === "synxis" ||
  "Choose the certified booking provider.";

const validateProviderPropertyId: TextFieldSingleValidation = (
  value,
  { siblingData },
) =>
  getSiblingValue(siblingData, "mode") !== "booking" ||
  (typeof value === "string" && /^\d+$/.test(value)) ||
  "Enter the numeric property ID supplied by the provider.";

const validateProviderChainId: TextFieldSingleValidation = (
  value,
  { siblingData },
) =>
  getSiblingValue(siblingData, "provider") !== "synxis" ||
  (typeof value === "string" && /^\d+$/.test(value)) ||
  "Enter the numeric SynXis chain ID.";

function getSiblingValue(siblingData: unknown, name: string) {
  return typeof siblingData === "object" && siblingData !== null
    ? (siblingData as Record<string, unknown>)[name]
    : undefined;
}

const HeadingBlock: Block = {
  slug: "heading",
  fields: [
    {
      name: "level",
      type: "select",
      defaultValue: "3",
      options: [
        { label: "Heading 3", value: "3" },
        { label: "Heading 4", value: "4" },
      ],
      required: true,
    },
    {
      name: "text",
      type: "text",
      localized: true,
      required: true,
    },
  ],
  labels: {
    plural: "Headings",
    singular: "Heading",
  },
};

const ParagraphBlock: Block = {
  slug: "paragraph",
  fields: [
    {
      name: "lead",
      type: "text",
      admin: {
        description: "Optional bold lead-in shown before the paragraph text.",
      },
      localized: true,
    },
    {
      name: "text",
      type: "textarea",
      localized: true,
      required: true,
    },
  ],
  labels: {
    plural: "Paragraphs",
    singular: "Paragraph",
  },
};

const ListBlock: Block = {
  slug: "list",
  fields: [
    {
      name: "ordered",
      type: "checkbox",
      defaultValue: false,
      label: "Numbered list",
    },
    {
      name: "items",
      type: "array",
      fields: [
        {
          name: "lead",
          type: "text",
          admin: {
            description: "Optional bold lead-in shown before the item text.",
          },
          localized: true,
        },
        {
          name: "text",
          type: "textarea",
          localized: true,
          required: true,
        },
      ],
      minRows: 1,
      required: true,
    },
  ],
  labels: {
    plural: "Lists",
    singular: "List",
  },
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
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["name", "propertyType", "city", "_status"],
    group: "Properties",
    preview: (doc, { locale }) =>
      getPreviewUrl(getPropertyPath(doc, locale as Locale)),
    useAsTitle: "name",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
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
                { label: "Hotel", value: "hotel" },
                {
                  label: "Serviced apartment",
                  value: "service-apartment",
                },
              ],
              required: true,
            },
            {
              name: "city",
              type: "relationship",
              relationTo: "cities",
              required: true,
            },
            {
              name: "listingTitle",
              type: "text",
              admin: {
                description:
                  "Optional card title when it intentionally differs from the property name.",
              },
              label: "Listing card title",
              localized: true,
            },
            {
              name: "listingAccessibleName",
              type: "text",
              admin: {
                description:
                  "Optional screen-reader label when the visible card title is not sufficiently clear.",
              },
              label: "Listing accessibility label",
              localized: true,
            },
            {
              name: "sortOrder",
              type: "number",
              admin: {
                description:
                  "Lower numbers appear first in the default property listing.",
              },
              defaultValue: 100,
              min: 0,
              required: true,
            },
          ],
          label: "Identity",
        },
        {
          fields: [
            {
              name: "summary",
              type: "textarea",
              admin: {
                description:
                  "The introduction shown near the property name on the public page.",
              },
              localized: true,
              required: true,
            },
            {
              name: "redesignSummary",
              type: "textarea",
              label: "Card description",
              localized: true,
              admin: { description: "Optional editorial card copy. Empty uses the property summary." },
            },
            {
              name: "redesignOverview",
              type: "textarea",
              label: "Overview introduction",
              localized: true,
            },
            {
              name: "detailBlocks",
              type: "blocks",
              blocks: [HeadingBlock, ParagraphBlock, ListBlock],
              label: "Property details",
            },
          ],
          label: "Introduction",
        },
        {
          fields: [
            {
              name: "listingImage",
              type: "upload",
              label: "Listing card image",
              relationTo: "media",
              required: true,
            },
            {
              name: "redesignListingImage",
              type: "upload",
              label: "Listing card image",
              relationTo: "media",
            },
            {
              name: "homepageImage",
              type: "upload",
              admin: {
                description:
                  "Optional image used when this property appears on the homepage.",
              },
              label: "Homepage card image",
              relationTo: "media",
            },
            {
              name: "redesignHomepageImage",
              type: "upload",
              label: "Archived homepage card selection",
              admin: {
                hidden: true,
                description: "Retained for migration recovery. Edit Homepage image instead.",
              },
              relationTo: "media",
            },
            {
              name: "heroImages",
              type: "upload",
              hasMany: true,
              minRows: 1,
              relationTo: "media",
              required: true,
            },
            {
              name: "heroImageFocalPoints",
              type: "array",
              admin: {
                description:
                  "Optional per-slide crop positions. When used, add one row for every hero image in the same order.",
              },
              fields: [
                {
                  name: "x",
                  type: "number",
                  max: 100,
                  min: 0,
                  required: true,
                },
                {
                  name: "y",
                  type: "number",
                  max: 100,
                  min: 0,
                  required: true,
                },
              ],
              label: "Hero image crop positions",
            },
            {
              name: "galleryImages",
              type: "upload",
              admin: {
                description:
                  "Optional approved property gallery beyond the hero slideshow.",
              },
              hasMany: true,
              relationTo: "media",
            },
            {
              name: "photoTitles",
              type: "array",
              label: "Photo titles",
              admin: {
                description: "Optional visible titles for this property's banner, gallery and room photos. Choose a photo already used on this property. Titles are separate from Media accessibility descriptions; leave a language blank to show no title in that language.",
              },
              fields: [
                {
                  name: "image",
                  label: "Photo",
                  type: "upload",
                  relationTo: "media",
                  required: true,
                  admin: { allowCreate: false },
                  filterOptions: ({ data, siblingData }) =>
                    getPropertyPhotoTitleFilter(
                      data,
                      (siblingData as { image?: number | { id: number } } | undefined)?.image,
                    ),
                },
                { name: "title", label: "Photo title", type: "text", localized: true, maxLength: 120 },
              ],
              validate: (rows) => {
                const ids = (rows ?? []).flatMap((row) => {
                  const image = (row as { image?: number | { id: number } } | null)?.image;
                  const id = typeof image === "number" ? image : image?.id;
                  return id === undefined ? [] : [id];
                });
                return new Set(ids).size === ids.length || "Choose each photo only once in Photo titles.";
              },
            },
          ],
          label: "Media",
        },
        {
          fields: [
            {
              name: "featureGroups",
              type: "array",
              fields: [
                {
                  name: "title",
                  type: "text",
                  localized: true,
                  required: true,
                },
                {
                  name: "amenities",
                  type: "relationship",
                  hasMany: true,
                  minRows: 1,
                  relationTo: "amenities",
                  required: true,
                },
              ],
              label: "Amenity groups",
            },
          ],
          label: "Amenities",
        },
        {
          fields: [
            {
              name: "rooms",
              type: "array",
              fields: [
                {
                  name: "key",
                  type: "text",
                  admin: {
                    description:
                      "Stable lowercase identifier for this room within the property.",
                  },
                  required: true,
                  validate: validateSlug,
                },
                {
                  name: "name",
                  type: "text",
                  localized: true,
                  required: true,
                },
                {
                  name: "description",
                  type: "textarea",
                  localized: true,
                  required: true,
                },
                {
                  name: "features",
                  type: "array",
                  fields: [
                    {
                      name: "label",
                      type: "text",
                      localized: true,
                      required: true,
                    },
                  ],
                },
                {
                  name: "images",
                  type: "upload",
                  hasMany: true,
                  minRows: 1,
                  relationTo: "media",
                  required: true,
                },
              ],
              label: "Room types",
            },
          ],
          label: "Rooms",
        },
        {
          fields: [
            {
              name: "floorPlans",
              type: "array",
              fields: [
                {
                  name: "key",
                  type: "text",
                  admin: {
                    description:
                      "Stable lowercase identifier for this floor plan within the property.",
                  },
                  required: true,
                  validate: validateSlug,
                },
                {
                  name: "name",
                  type: "text",
                  localized: true,
                  required: true,
                },
                {
                  name: "description",
                  type: "textarea",
                  localized: true,
                  required: true,
                },
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  required: true,
                },
              ],
            },
          ],
          label: "Floor plans",
        },
        {
          fields: [
            {
              name: "address",
              type: "textarea",
              admin: {
                description:
                  "Optional approved street address for display and structured data.",
              },
              localized: true,
            },
            {
              name: "coordinates",
              type: "group",
              admin: {
                description:
                  "Optional approved coordinates for structured location data.",
              },
              fields: [
                {
                  name: "latitude",
                  type: "number",
                  max: 90,
                  min: -90,
                },
                {
                  name: "longitude",
                  type: "number",
                  max: 180,
                  min: -180,
                },
              ],
            },
            {
              name: "mapEmbedUrl",
              type: "text",
              admin: {
                description:
                  "Approved Google Maps embed or destination URL.",
              },
              label: "Map URL",
              validate: validateGoogleUrl,
            },
            {
              name: "googleReviewsUrl",
              type: "text",
              admin: {
                description:
                  "Approved property-specific Google reviews destination.",
              },
              label: "Google reviews URL",
              validate: validateGoogleUrl,
            },
            {
              name: "nearbyGroups",
              type: "array",
              fields: [
                {
                  name: "heading",
                  type: "text",
                  localized: true,
                  required: true,
                },
                {
                  name: "places",
                  type: "array",
                  fields: [
                    {
                      name: "name",
                      type: "text",
                      localized: true,
                      required: true,
                    },
                    {
                      name: "distance",
                      type: "text",
                      admin: {
                        description:
                          "Editorial display text until a verified numeric source is approved.",
                      },
                      localized: true,
                      required: true,
                    },
                  ],
                  required: true,
                },
              ],
              label: "Nearby places",
            },
          ],
          label: "Place",
        },
        {
          fields: [
            {
              name: "relatedProperties",
              type: "array",
              admin: {
                description:
                  "Choose up to three public properties, in the order guests should see them. The cards use each property's canonical listing data during the migration.",
              },
              fields: [
                {
                  name: "propertyType",
                  type: "select",
                  label: "Property type",
                  options: [
                    { label: "Hotel", value: "hotel" },
                    {
                      label: "Serviced apartment",
                      value: "service-apartment",
                    },
                  ],
                  required: true,
                },
                {
                  name: "slug",
                  type: "text",
                  admin: {
                    description:
                      "The property's existing lowercase URL slug.",
                  },
                  required: true,
                  validate: validateSlug,
                },
              ],
              label: "Related properties",
              maxRows: 3,
            },
            {
              name: "faqs",
              type: "relationship",
              hasMany: true,
              relationTo: "faqs",
            },
            {
              name: "testimonials",
              type: "relationship",
              hasMany: true,
              relationTo: "testimonials",
            },
          ],
          label: "Guest content",
        },
        {
          fields: [
            {
              name: "booking",
              type: "group",
              fields: [
                {
                  name: "mode",
                  type: "select",
                  options: [
                    { label: "Booking provider", value: "booking" },
                    { label: "Property enquiry", value: "enquiry" },
                  ],
                  required: true,
                },
                {
                  name: "provider",
                  type: "select",
                  admin: {
                    condition: (_, siblingData) =>
                      siblingData?.mode === "booking",
                  },
                  options: [
                    { label: "BookMyStay", value: "bookmystay" },
                    { label: "SynXis", value: "synxis" },
                  ],
                  validate: validateBookingProvider,
                },
                {
                  name: "providerPropertyId",
                  type: "text",
                  admin: {
                    condition: (_, siblingData) =>
                      siblingData?.mode === "booking",
                  },
                  label: "Provider property ID",
                  validate: validateProviderPropertyId,
                },
                {
                  name: "providerChainId",
                  type: "text",
                  admin: {
                    condition: (_, siblingData) =>
                      siblingData?.provider === "synxis",
                  },
                  label: "Provider chain ID",
                  validate: validateProviderChainId,
                },
              ],
            },
          ],
          label: "Booking",
        },
        {
          fields: [
            {
              name: "seo",
              type: "group",
              fields: [
                {
                  name: "title",
                  type: "text",
                  localized: true,
                  required: true,
                },
                {
                  name: "description",
                  type: "textarea",
                  localized: true,
                  required: true,
                },
                {
                  name: "image",
                  type: "upload",
                  label: "Social sharing image",
                  relationTo: "media",
                  required: true,
                },
              ],
            },
          ],
          label: "SEO",
        },
      ],
    },
    importSourceField(),
  ],
  hooks: {
    afterChange: [revalidateProperty],
    afterDelete: [revalidateDeletedProperty],
    beforeChange: [
      requireAdministratorToPublishCollection,
      protectPropertyIdentity,
    ],
    beforeOperation: [requireAdministratorToRestoreCollectionVersion],
  },
  versions: {
    drafts: true,
  },
};
