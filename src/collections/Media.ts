import path from "node:path";
import type { CollectionConfig, TextFieldSingleValidation } from "payload";

import {
  administratorField,
  administrators,
  authenticated,
  authenticatedField,
} from "@/cms/access";

const validateAltText: TextFieldSingleValidation = (value, { siblingData }) => {
  if (
    typeof siblingData === "object" &&
    siblingData !== null &&
    "decorative" in siblingData &&
    siblingData.decorative === true
  ) {
    return true;
  }

  return (
    (typeof value === "string" && value.trim().length > 0) ||
    "Add alt text, or mark this image as decorative."
  );
};

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    create: authenticated,
    delete: administrators,
    read: () => true,
    update: authenticated,
  },
  admin: {
    defaultColumns: ["filename", "alt", "updatedAt"],
    group: "Content",
    useAsTitle: "filename",
  },
  fields: [
    {
      name: "alt",
      type: "text",
      admin: {
        description: "Describe the image's purpose for guests using a screen reader.",
      },
      label: "Alt text",
      localized: true,
      validate: validateAltText,
    },
    {
      name: "decorative",
      type: "checkbox",
      admin: {
        description:
          "Use only when the image adds no information and should be ignored by screen readers.",
      },
      defaultValue: false,
      label: "Decorative image",
    },
    {
      name: "credit",
      type: "text",
      label: "Credit",
    },
    {
      name: "rightsNotes",
      type: "textarea",
      admin: {
        description: "Internal usage, licence, or expiry notes. Never shown publicly.",
      },
      access: {
        read: authenticatedField,
      },
      label: "Rights notes",
    },
    {
      name: "importSource",
      type: "group",
      access: {
        create: administratorField,
        read: administratorField,
        update: administratorField,
      },
      admin: {
        condition: () => false,
      },
      fields: [
        {
          name: "system",
          type: "text",
        },
        {
          name: "recordId",
          type: "text",
        },
        {
          name: "url",
          type: "text",
        },
        {
          name: "hash",
          type: "text",
        },
        {
          name: "importedAt",
          type: "date",
        },
      ],
      label: "Import source",
    },
  ],
  upload: {
    adminThumbnail: "thumbnail",
    focalPoint: true,
    imageSizes: [
      {
        fit: "cover",
        height: 320,
        name: "thumbnail",
        width: 480,
        withoutEnlargement: true,
      },
    ],
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    staticDir: path.resolve(process.cwd(), "media"),
  },
};
