import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "public"."_locales" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum__properties_v_published_locale" AS ENUM('en', 'ja');
  CREATE TABLE "properties_locales" (
    "name" varchar,
    "city" varchar,
    "summary" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_locales" (
    "version_name" varchar,
    "version_city" varchar,
    "version_summary" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  ALTER TABLE "_properties_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_properties_v" ADD COLUMN "published_locale" "enum__properties_v_published_locale";
  ALTER TABLE "properties_locales" ADD CONSTRAINT "properties_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_locales" ADD CONSTRAINT "_properties_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "properties_locales_locale_parent_id_unique" ON "properties_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_properties_v_locales_locale_parent_id_unique" ON "_properties_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_snapshot_idx" ON "_properties_v" USING btree ("snapshot");
  CREATE INDEX "_properties_v_published_locale_idx" ON "_properties_v" USING btree ("published_locale");
  -- Preserve existing monolingual content as English. Japanese rows must be explicit.
  INSERT INTO "properties_locales" ("name", "city", "summary", "_locale", "_parent_id")
  SELECT "name", "city", "summary", 'en', "id"
  FROM "properties";
  INSERT INTO "_properties_v_locales" ("version_name", "version_city", "version_summary", "_locale", "_parent_id")
  SELECT "version_name", "version_city", "version_summary", 'en', "id"
  FROM "_properties_v";
  ALTER TABLE "properties" DROP COLUMN "name";
  ALTER TABLE "properties" DROP COLUMN "city";
  ALTER TABLE "properties" DROP COLUMN "summary";
  ALTER TABLE "_properties_v" DROP COLUMN "version_name";
  ALTER TABLE "_properties_v" DROP COLUMN "version_city";
  ALTER TABLE "_properties_v" DROP COLUMN "version_summary";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "properties" ADD COLUMN "name" varchar;
  ALTER TABLE "properties" ADD COLUMN "city" varchar;
  ALTER TABLE "properties" ADD COLUMN "summary" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_name" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_city" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_summary" varchar;
  -- A rollback returns to the English-only schema without losing English content.
  UPDATE "properties" AS "property"
  SET
    "name" = "locale"."name",
    "city" = "locale"."city",
    "summary" = "locale"."summary"
  FROM "properties_locales" AS "locale"
  WHERE "locale"."_parent_id" = "property"."id"
    AND "locale"."_locale" = 'en';
  UPDATE "_properties_v" AS "version"
  SET
    "version_name" = "locale"."version_name",
    "version_city" = "locale"."version_city",
    "version_summary" = "locale"."version_summary"
  FROM "_properties_v_locales" AS "locale"
  WHERE "locale"."_parent_id" = "version"."id"
    AND "locale"."_locale" = 'en';
  ALTER TABLE "properties_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "properties_locales" CASCADE;
  DROP TABLE "_properties_v_locales" CASCADE;
  DROP INDEX "_properties_v_snapshot_idx";
  DROP INDEX "_properties_v_published_locale_idx";
  ALTER TABLE "_properties_v" DROP COLUMN "snapshot";
  ALTER TABLE "_properties_v" DROP COLUMN "published_locale";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum__properties_v_published_locale";`)
}
