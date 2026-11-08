import type {
  Block,
  CollectionConfig,
  Field,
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
import { importSourceField } from "@/cms/fields";
import { getPostSlugFromPath } from "@/cms/post-routes";
import { getPreviewUrl } from "@/cms/preview-url";
import {
  revalidateDeletedPost,
  revalidatePost,
} from "@/collections/hooks/revalidatePost";
import { protectPostIdentity } from "@/collections/hooks/protectPostIdentity";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

const validateLink: TextFieldSingleValidation = (value) => {
  if (!value) return true;
  if (typeof value !== "string") return "Use a local path or complete HTTPS URL.";
  if (value.startsWith("/")) return true;

  try {
    return new URL(value).protocol === "https:"
      ? true
      : "Use a local path or complete HTTPS URL.";
  } catch {
    return "Use a local path or complete HTTPS URL.";
  }
};

const validatePostSlug: TextFieldSingleValidation = (value) =>
  typeof value !== "string" || Boolean(getPostSlugFromPath(`/blogs/${value}/`)) ||
  "Use lowercase letters, numbers and single hyphens. News, search-listing and page are reserved.";

function inlineContentField(name = "content"): Field {
  return {
    name,
    type: "array",
    fields: [
      {
        name: "text",
        type: "textarea",
        localized: true,
        required: true,
      },
      {
        name: "bold",
        type: "checkbox",
        defaultValue: false,
      },
      {
        name: "italic",
        type: "checkbox",
        defaultValue: false,
      },
      {
        name: "href",
        type: "text",
        validate: validateLink,
      },
    ],
    minRows: 1,
    required: true,
  };
}

const ParagraphBlock: Block = {
  slug: "paragraph",
  fields: [inlineContentField()],
  labels: {
    plural: "Paragraphs",
    singular: "Paragraph",
  },
};

const HeadingBlock: Block = {
  slug: "heading",
  fields: [
    {
      name: "level",
      type: "select",
      options: [
        { label: "Heading 2", value: "2" },
        { label: "Heading 3", value: "3" },
      ],
      required: true,
    },
    inlineContentField(),
  ],
  labels: {
    plural: "Headings",
    singular: "Heading",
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
      fields: [inlineContentField()],
      minRows: 1,
      required: true,
    },
  ],
  labels: {
    plural: "Lists",
    singular: "List",
  },
};

const TableBlock: Block = {
  slug: "table",
  fields: [
    {
      name: "rows",
      type: "array",
      fields: [
        {
          name: "cells",
          type: "array",
          fields: [inlineContentField()],
          minRows: 1,
          required: true,
        },
      ],
      minRows: 1,
      required: true,
    },
  ],
  labels: {
    plural: "Tables",
    singular: "Table",
  },
};

function getPostPath(doc: Record<string, unknown>, locale: Locale) {
  return typeof doc.slug === "string"
    ? localizedPath(`/blogs/${doc.slug}`, locale)
    : null;
}

export const Posts: CollectionConfig = {
  slug: "posts",
  access: {
    create: createDraftsOrPublishAsAdministrator,
    delete: releaseAdministrators,
    read: authenticatedOrPublished,
    readVersions: authenticated,
    update: updateDraftsOrManagePublishedContent,
  },
  admin: {
    defaultColumns: ["title", "postType", "publishedAt", "_status"],
    group: "Resources",
    preview: (doc, { locale }) =>
      getPreviewUrl(getPostPath(doc, locale as Locale)),
    useAsTitle: "title",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Article",
          fields: [
            {
              name: "title",
              type: "text",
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
              validate: validatePostSlug,
            },
            {
              name: "postType",
              type: "select",
              label: "Article type",
              options: [
                { label: "Blog", value: "blog" },
                { label: "News", value: "news" },
              ],
              required: true,
            },
            {
              name: "publishedAt",
              type: "date",
              admin: {
                date: {
                  displayFormat: "dd MMM yyyy HH:mm",
                  pickerAppearance: "dayAndTime",
                },
              },
              label: "Publication date",
              required: true,
            },
            {
              name: "author",
              type: "text",
              admin: {
                description: "Shown on News cards and News detail pages.",
              },
              label: "Author",
            },
            {
              name: "excerpt",
              type: "textarea",
              localized: true,
              required: true,
            },
            {
              name: "redesignExcerpt",
              type: "textarea",
              label: "Card excerpt",
              localized: true,
              admin: { description: "Optional excerpt for Blog cards. Empty uses the article excerpt." },
            },
            {
              name: "featuredImage",
              type: "upload",
              relationTo: "media",
              required: true,
            },
            {
              name: "content",
              type: "blocks",
              blocks: [ParagraphBlock, HeadingBlock, ListBlock, TableBlock],
              minRows: 1,
              required: true,
            },
            {
              name: "tags",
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
    afterChange: [revalidatePost],
    afterDelete: [revalidateDeletedPost],
    beforeChange: [protectPostIdentity, requireAdministratorToPublishCollection],
    beforeOperation: [requireAdministratorToRestoreCollectionVersion],
  },
  versions: {
    drafts: true,
  },
};
