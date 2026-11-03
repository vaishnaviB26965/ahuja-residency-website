import { postgresAdapter } from "@payloadcms/db-postgres";
import { readFileSync } from "node:fs";
import path from "node:path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

import { getMediaStoragePlugin } from "@/cms/storage";
import { mediaBrowserUploadMaxBytes } from "@/cms/media-storage-policy";
import { Amenities } from "@/collections/Amenities";
import { Cities } from "@/collections/Cities";
import { Faqs } from "@/collections/Faqs";
import { Media } from "@/collections/Media";
import { Pages } from "@/collections/Pages";
import { Posts } from "@/collections/Posts";
import { Properties } from "@/collections/Properties";
import { Testimonials } from "@/collections/Testimonials";
import { TeamMembers } from "@/collections/TeamMembers";
import { Users } from "@/collections/Users";
import { Venues } from "@/collections/Venues";
import { WebStories } from "@/collections/WebStories";
import { SiteSettings } from "@/globals/SiteSettings";
import { Homepage } from "@/globals/Homepage";
import { PageEditors } from "@/globals/PageEditors";
import { defaultLocale, localeLabels, locales } from "@/i18n/locales";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

function requireEnvironmentVariable(name: "DATABASE_URL" | "PAYLOAD_SECRET") {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} must be set`);
  }

  return value;
}

function getDatabasePool() {
  const connectionString = requireEnvironmentVariable("DATABASE_URL");
  const databaseUrl = new URL(connectionString);

  if (!databaseUrl.hostname.endsWith(".supabase.com")) {
    return { connectionString, max: 5 };
  }

  databaseUrl.searchParams.delete("sslmode");

  return {
    connectionString: databaseUrl.toString(),
    max: 5,
    ssl: {
      ca: readFileSync(path.resolve(dirname, "supabase-root-2021.crt"), "utf8"),
      rejectUnauthorized: true,
    },
  };
}

export default buildConfig({
  admin: {
    user: Users.slug,
    components: { beforeDashboard: ["@/admin/EditingHelp#EditingHelp"] },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Cities,
    Amenities,
    Faqs,
    Testimonials,
    TeamMembers,
    Properties,
    Posts,
    Pages,
    Venues,
    WebStories,
  ],
  db: postgresAdapter({
    pool: getDatabasePool(),
    push: false,
  }),
  graphQL: {
    disable: true,
  },
  localization: {
    defaultLocale,
    fallback: false,
    locales: locales.map((code) => ({ code, label: localeLabels[code] })),
  },
  globals: [Homepage, SiteSettings, ...PageEditors],
  plugins: [getMediaStoragePlugin()],
  secret: requireEnvironmentVariable("PAYLOAD_SECRET"),
  sharp,
  telemetry: false,
  upload: {
    abortOnLimit: true,
    limits: {
      fileSize: mediaBrowserUploadMaxBytes,
    },
    responseOnLimit:
      "Media uploads are limited to 4 MB. Use an approved import workflow for larger masters.",
  },
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
