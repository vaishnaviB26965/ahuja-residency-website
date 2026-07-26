import { postgresAdapter } from "@payloadcms/db-postgres";
import path from "node:path";
import { buildConfig } from "payload";
import { fileURLToPath } from "node:url";

import { Properties } from "@/collections/Properties";
import { Users } from "@/collections/Users";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

function requireEnvironmentVariable(name: "DATABASE_URL" | "PAYLOAD_SECRET") {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} must be set`);
  }

  return value;
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Properties],
  db: postgresAdapter({
    pool: {
      connectionString: requireEnvironmentVariable("DATABASE_URL"),
    },
    push: false,
  }),
  graphQL: {
    disable: true,
  },
  secret: requireEnvironmentVariable("PAYLOAD_SECRET"),
  telemetry: false,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
