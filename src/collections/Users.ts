import type { CollectionConfig } from "payload";
import { APIError } from "payload";

import {
  isAdministrator,
  releaseAdministratorField,
  releaseAdministrators,
  releaseAdministratorsOrSelf,
} from "@/cms/access";

export const Users: CollectionConfig = {
  slug: "users",
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: releaseAdministrators,
    delete: releaseAdministrators,
    read: releaseAdministratorsOrSelf,
    update: releaseAdministratorsOrSelf,
  },
  admin: {
    useAsTitle: "email",
  },
  auth: {
    lockTime: 15 * 60 * 1000,
    maxLoginAttempts: 5,
  },
  fields: [
    {
      name: "role",
      type: "select",
      access: {
        update: releaseAdministratorField,
      },
      defaultValue: "editor",
      hooks: {
        beforeValidate: [
          async ({ operation, req, value }) => {
            if (operation !== "create") {
              return value;
            }

            const { totalDocs } = await req.payload.count({
              collection: "users",
              overrideAccess: true,
              req,
            });

            return totalDocs === 0 ? "administrator" : value;
          },
        ],
      },
      label: "Role",
      options: [
        {
          label: "Administrator",
          value: "administrator",
        },
        {
          label: "Editor",
          value: "editor",
        },
      ],
      required: true,
      saveToJWT: true,
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, operation, originalDoc, req }) => {
        if (
          operation !== "update" ||
          !isAdministrator(originalDoc) ||
          data.role !== "editor"
        ) {
          return data;
        }

        const { totalDocs } = await req.payload.count({
          collection: "users",
          overrideAccess: true,
          req,
          where: {
            role: {
              equals: "administrator",
            },
          },
        });

        if (totalDocs <= 1) {
          throw new APIError(
            "Create another administrator before changing the final administrator to an editor.",
            400,
          );
        }

        return data;
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        const user = await req.payload.findByID({
          collection: "users",
          id,
          overrideAccess: true,
          req,
        });

        if (!isAdministrator(user)) {
          return;
        }

        const { totalDocs } = await req.payload.count({
          collection: "users",
          overrideAccess: true,
          req,
          where: {
            role: {
              equals: "administrator",
            },
          },
        });

        if (totalDocs <= 1) {
          throw new APIError(
            "Create another administrator before deleting the final administrator.",
            400,
          );
        }
      },
    ],
  },
};
