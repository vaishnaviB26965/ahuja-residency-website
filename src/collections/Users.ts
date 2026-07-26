import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
  },
  auth: {
    lockTime: 15 * 60 * 1000,
    maxLoginAttempts: 5,
  },
  fields: [],
};
