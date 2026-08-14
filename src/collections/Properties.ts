import type {
  Access,
  CollectionConfig,
  TextFieldSingleValidation,
} from "payload";

const authenticated: Access = ({ req }) => Boolean(req.user);

const validateSlug: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string") {
    return true;
  }

  return (
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ||
    "Use lowercase letters, numbers, and single hyphens only."
  );
};

function getPropertyPath(doc: Record<string, unknown>) {
  if (typeof doc.slug !== "string") {
    return null;
  }

  if (doc.propertyType === "hotel") {
    return `/hotels/${doc.slug}`;
  }

  if (doc.propertyType === "service-apartment") {
    return `/service-apartments/${doc.slug}`;
  }

  return null;
}

export const Properties: CollectionConfig = {
  slug: "properties",
  access: {
    create: authenticated,
    delete: authenticated,
    read: ({ req }) =>
      req.user
        ? true
        : {
            _status: {
              equals: "published",
            },
          },
    readVersions: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ["name", "propertyType", "city", "_status"],
    group: "Content",
    preview: getPropertyPath,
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
  versions: {
    drafts: true,
  },
};
