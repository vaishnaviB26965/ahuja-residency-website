import type {
  Field,
  TextFieldSingleValidation,
} from "payload";

import { administratorField } from "@/cms/access";

export const validateSlug: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string") {
    return true;
  }

  return (
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ||
    "Use lowercase letters, numbers, and single hyphens only."
  );
};

export function importSourceField(): Field {
  return {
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
  };
}
