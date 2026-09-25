import type { CollectionBeforeValidateHook, CollectionConfig, Field } from "payload";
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
import { importSourceField } from "@/cms/fields";
import { getPreviewUrl } from "@/cms/preview-url";
import {
  getResourcePagePath,
  isResourcePageKey,
} from "@/cms/resource-page-routes";
import { protectResourcePageIdentity } from "@/collections/hooks/protectResourcePageIdentity";
import {
  revalidateDeletedResourcePage,
  revalidateResourcePage,
} from "@/collections/hooks/revalidateResourcePage";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

const faqGroupFields: Field[] = [
  { name: "key", type: "select", required: true, options: [
    { label: "Hotels and suites", value: "hotel-suites" },
    { label: "Service apartments", value: "service-apartments" },
  ] },
  { name: "title", type: "text", localized: true, required: true },
  { name: "openFirst", type: "checkbox", defaultValue: false, label: "Open the first item initially" },
  { name: "items", type: "relationship", hasMany: true, relationTo: "faqs", required: true },
];

function hasItems(value: unknown) {
  return Array.isArray(value) && value.length > 0;
}

const validateResourcePageStructure: CollectionBeforeValidateHook = ({ data }) => {
  if (!data || !isResourcePageKey(data.pageKey)) return data;

  const missing =
    data.pageKey === "our-gallery"
      ? !hasItems(data.galleryGroups)
      : data.pageKey === "faqs"
        ? !hasItems(data.faqGroups)
        : data.pageKey === "long-stays"
          ? !data.longStay?.introduction || !hasItems(data.longStay?.audiences) || !hasItems(data.longStay?.steps)
        : !data.introduction || !data.sideImage || !hasItems(data.testimonialItems);

  if (missing) {
    throw new APIError(
      `Complete the required ${data.pageKey} content before saving.`,
      400,
    );
  }

  return data;
};

function getPagePreviewPath(doc: Record<string, unknown>, locale: Locale) {
  return isResourcePageKey(doc.pageKey)
    ? localizedPath(getResourcePagePath(doc.pageKey), locale) + (doc.pageKey === "long-stays" ? "?design=new" : "")
    : null;
}

export const Pages: CollectionConfig = {
  slug: "pages",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["title", "pageKey", "_status"],
    group: "Pages",
    preview: (doc, { locale }) =>
      getPreviewUrl(getPagePreviewPath(doc, locale as Locale)),
    useAsTitle: "title",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Page",
          fields: [
            {
              name: "pageKey",
              type: "select",
              admin: {
                description:
                  "The public route and template. Change only through an approved URL migration.",
              },
              options: [
                { label: "Gallery", value: "our-gallery" },
                { label: "Frequently asked questions", value: "faqs" },
                { label: "Testimonials", value: "testimonials" },
                { label: "Long stays", value: "long-stays" },
              ],
              required: true,
              unique: true,
            },
            {
              name: "title",
              type: "text",
              label: "Page heading",
              localized: true,
              required: true,
            },
            {
              name: "heroImage",
              type: "upload",
              relationTo: "media",
              required: true,
            },
          ],
        },
        {
          label: "Gallery",
          fields: [
            {
              name: "galleryGroups",
              type: "array",
              admin: {
                condition: (data) => data?.pageKey === "our-gallery",
              },
              fields: [
                {
                  name: "key",
                  type: "select",
                  options: [
                    { label: "Hotels and suites", value: "hotels" },
                    { label: "Service apartments", value: "apartments" },
                  ],
                  required: true,
                },
                {
                  name: "title",
                  type: "text",
                  localized: true,
                  required: true,
                },
                {
                  name: "images",
                  type: "relationship",
                  hasMany: true,
                  relationTo: "media",
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: "Questions",
          fields: [
            {
              name: "faqGroups",
              type: "array",
              admin: { condition: (data) => data?.pageKey === "faqs" },
              fields: faqGroupFields,
            },
            {
              name: "redesignFaqGroups",
              type: "array",
              label: "New design questions",
              admin: { condition: (data) => data?.pageKey === "faqs", description: "Separate ordered FAQ selections for the new design; empty uses the current groups." },
              fields: faqGroupFields,
            },
          ],
        },
        {
          label: "Testimonials",
          fields: [
            {
              name: "introduction",
              type: "group",
              admin: { condition: (data) => data?.pageKey === "testimonials" },
              fields: [
                {
                  name: "overline",
                  type: "text",
                  localized: true,
                  required: true,
                },
                {
                  name: "title",
                  type: "text",
                  localized: true,
                  required: true,
                },
              ],
            },
            {
              name: "sideImage",
              type: "upload",
              admin: { condition: (data) => data?.pageKey === "testimonials" },
              relationTo: "media",
            },
            {
              name: "testimonialItems",
              type: "relationship",
              admin: { condition: (data) => data?.pageKey === "testimonials" },
              hasMany: true,
              relationTo: "testimonials",
            },
          ],
        },
        {
          label: "Long stays",
          fields: [{
            name: "longStay",
            type: "group",
            admin: { condition: (data) => data?.pageKey === "long-stays" },
            fields: [
              { name: "introduction", type: "textarea", localized: true },
              { name: "note", type: "textarea", localized: true },
              { name: "audiencesTitle", type: "text", localized: true },
              { name: "audiencesIntroduction", type: "textarea", localized: true },
              { name: "audiences", type: "array", fields: [
                { name: "title", type: "text", localized: true, required: true },
                { name: "description", type: "textarea", localized: true, required: true },
              ] },
              { name: "amenitiesTitle", type: "text", localized: true },
              { name: "amenities", type: "array", fields: [
                { name: "label", type: "text", localized: true, required: true },
              ] },
              { name: "amenitiesNote", type: "textarea", localized: true },
              { name: "stepsTitle", type: "text", localized: true },
              { name: "steps", type: "array", fields: [
                { name: "title", type: "text", localized: true, required: true },
                { name: "description", type: "textarea", localized: true, required: true },
              ] },
              { name: "contactTitle", type: "text", localized: true },
              { name: "contactDescription", type: "textarea", localized: true },
              { name: "featuredTitle", type: "text", localized: true },
              { name: "featuredProperties", type: "relationship", relationTo: "properties", hasMany: true },
            ],
          }],
        },
        {
          label: "Search and sharing",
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
              ],
            },
          ],
        },
      ],
    },
    importSourceField(),
  ],
  hooks: {
    afterChange: [revalidateResourcePage],
    afterDelete: [revalidateDeletedResourcePage],
    beforeChange: [protectResourcePageIdentity, requireAdministratorToPublishCollection],
    beforeOperation: [requireAdministratorToRestoreCollectionVersion],
    beforeValidate: [validateResourcePageStructure],
  },
  versions: { drafts: true },
};
