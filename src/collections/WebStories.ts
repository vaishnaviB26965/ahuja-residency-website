import type {
  CollectionBeforeValidateHook,
  CollectionConfig,
} from "payload";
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
import { validateStoryLink } from "@/cms/web-story-link";
import { protectWebStoryIdentity } from "@/collections/hooks/protectWebStoryIdentity";
import {
  revalidateDeletedWebStory,
  revalidateWebStory,
} from "@/collections/hooks/revalidateWebStory";
import { validateWebStoryMedia } from "@/collections/hooks/validateWebStoryMedia";

const validateStorySlides: CollectionBeforeValidateHook = ({ data }) => {
  if (!data || !Array.isArray(data.slides)) return data;

  for (const [index, slide] of data.slides.entries()) {
    if (!slide || typeof slide !== "object") continue;
    const hasLabel = typeof slide.ctaLabel === "string" && slide.ctaLabel.trim();
    const hasUrl = typeof slide.ctaUrl === "string" && slide.ctaUrl.trim();
    if (Boolean(hasLabel) !== Boolean(hasUrl)) {
      throw new APIError(
        `Slide ${index + 1}: add both the action label and destination, or leave both empty.`,
        400,
      );
    }
  }

  return data;
};

function getWebStoryPreviewPath(doc: Record<string, unknown>) {
  return typeof doc.slug === "string" ? `/web-stories/${doc.slug}/` : null;
}

export const WebStories: CollectionConfig = {
  slug: "web-stories",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["title", "sortOrder", "_status"],
    group: "Resources",
    preview: (doc) => getPreviewUrl(getWebStoryPreviewPath(doc)),
    useAsTitle: "title",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Story",
          fields: [
            {
              name: "title",
              type: "text",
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
              name: "sortOrder",
              type: "number",
              admin: {
                description: "Zero appears first on the Web Stories page.",
              },
              min: 0,
              required: true,
            },
            {
              name: "posterImage",
              type: "upload",
              relationTo: "media",
              required: true,
            },
            {
              name: "posterLandscape",
              type: "upload",
              admin: {
                description: "Optional wide preview image used by Story discovery surfaces.",
              },
              relationTo: "media",
            },
            {
              name: "posterSquare",
              type: "upload",
              admin: {
                description: "Optional square preview image used by Story discovery surfaces.",
              },
              relationTo: "media",
            },
            {
              name: "publisherLogo",
              type: "upload",
              relationTo: "media",
              required: true,
            },
            {
              name: "slides",
              type: "array",
              fields: [
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  required: true,
                },
                {
                  name: "backgroundObjectFit",
                  type: "select",
                  admin: { hidden: true },
                  defaultValue: "fill",
                  options: [
                    { label: "Fill", value: "fill" },
                    { label: "Contain", value: "contain" },
                    { label: "Cover", value: "cover" },
                  ],
                  required: true,
                },
                {
                  name: "backgroundObjectPosition",
                  type: "text",
                  admin: { hidden: true },
                  defaultValue: "50% 50%",
                  required: true,
                },
                {
                  name: "artworkLayers",
                  type: "array",
                  admin: {
                    description:
                      "Optional visible images positioned over the background, in source order.",
                  },
                  fields: [
                    {
                      name: "image",
                      type: "upload",
                      relationTo: "media",
                      required: true,
                    },
                    ...layoutFields(),
                    {
                      name: "objectFit",
                      type: "select",
                      admin: { hidden: true },
                      defaultValue: "fill",
                      options: [
                        { label: "Fill", value: "fill" },
                        { label: "Contain", value: "contain" },
                        { label: "Cover", value: "cover" },
                      ],
                      required: true,
                    },
                  ],
                },
                {
                  name: "imageAlt",
                  type: "text",
                  required: true,
                },
                {
                  name: "textBlocks",
                  type: "array",
                  admin: {
                    description: "Visible text positioned over the slide, in source order.",
                  },
                  fields: [
                    {
                      name: "kind",
                      type: "select",
                      defaultValue: "body",
                      options: [
                        { label: "Heading", value: "heading" },
                        { label: "Body", value: "body" },
                      ],
                      required: true,
                    },
                    {
                      name: "text",
                      type: "textarea",
                      required: true,
                    },
                    ...layoutFields(),
                    {
                      name: "textColor",
                      type: "text",
                      admin: { hidden: true },
                      defaultValue: "rgb(255, 255, 255)",
                      required: true,
                    },
                    {
                      name: "fontSize",
                      type: "number",
                      admin: { hidden: true },
                      defaultValue: 32,
                      min: 1,
                      required: true,
                    },
                    {
                      name: "lineHeight",
                      type: "number",
                      admin: { hidden: true },
                      defaultValue: 40,
                      min: 1,
                      required: true,
                    },
                    {
                      name: "fontWeight",
                      type: "select",
                      admin: { hidden: true },
                      defaultValue: "400",
                      options: ["300", "400", "500", "600", "700", "800", "900"],
                      required: true,
                    },
                    {
                      name: "fontFamily",
                      type: "select",
                      admin: { hidden: true },
                      defaultValue: "Roboto",
                      options: [
                        "ABeeZee",
                        "AR One Sans",
                        "Abril Fatface",
                        "Aclonica",
                        "Acme",
                        "ADLaM Display",
                        "Alata",
                        "Arbutus Slab",
                        "Arial",
                        "Abyssinica SIL",
                        "Abel",
                        "Fauna One",
                        "Glacial Indifference",
                        "Playfair Display",
                        "Roboto",
                      ],
                      required: true,
                    },
                    {
                      name: "letterSpacing",
                      type: "number",
                      admin: { hidden: true },
                      defaultValue: 0,
                      required: true,
                    },
                    {
                      name: "textAlign",
                      type: "select",
                      admin: { hidden: true },
                      defaultValue: "start",
                      options: ["start", "center", "end", "left", "right"],
                      required: true,
                    },
                  ],
                },
                {
                  name: "durationSeconds",
                  type: "number",
                  admin: {
                    description:
                      "Leave empty for manual navigation, matching the current public Stories.",
                  },
                  max: 30,
                  min: 3,
                },
                {
                  name: "ctaLabel",
                  type: "text",
                  label: "Action label",
                },
                {
                  name: "ctaUrl",
                  type: "text",
                  label: "Action destination",
                  validate: validateStoryLink,
                },
              ],
              minRows: 1,
              required: true,
            },
          ],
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
                  required: true,
                },
                {
                  name: "description",
                  type: "textarea",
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
    afterChange: [revalidateWebStory],
    afterDelete: [revalidateDeletedWebStory],
    beforeChange: [
      protectWebStoryIdentity,
      validateWebStoryMedia,
      requireAdministratorToPublishCollection,
    ],
    beforeOperation: [requireAdministratorToRestoreCollectionVersion],
    beforeValidate: [validateStorySlides],
  },
  versions: { drafts: true },
};

function layoutFields() {
  return [
    {
      name: "x",
      type: "number" as const,
      admin: { hidden: true },
      defaultValue: 8,
      required: true,
    },
    {
      name: "y",
      type: "number" as const,
      admin: { hidden: true },
      defaultValue: 65,
      required: true,
    },
    {
      name: "width",
      type: "number" as const,
      admin: { hidden: true },
      defaultValue: 84,
      min: 0,
      required: true,
    },
    {
      name: "height",
      type: "number" as const,
      admin: { hidden: true },
      defaultValue: 25,
      min: 0,
      required: true,
    },
    {
      name: "zIndex",
      type: "number" as const,
      admin: { hidden: true },
      defaultValue: 0,
      max: 100,
      min: 0,
      required: true,
    },
  ];
}
