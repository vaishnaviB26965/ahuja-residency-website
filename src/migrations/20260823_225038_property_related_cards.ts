import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (
      SELECT 1
      FROM "media"
      WHERE "sizes_thumbnail_url" IS NOT NULL
        OR "sizes_thumbnail_width" IS NOT NULL
        OR "sizes_thumbnail_height" IS NOT NULL
        OR "sizes_thumbnail_mime_type" IS NOT NULL
        OR "sizes_thumbnail_filesize" IS NOT NULL
        OR "sizes_thumbnail_filename" IS NOT NULL
    ) THEN
      RAISE EXCEPTION 'property_related_cards cannot remove persisted thumbnail metadata; reconcile Media records first';
    END IF;
  END $$;
  CREATE TYPE "public"."enum_properties_related_properties_property_type" AS ENUM('hotel', 'service-apartment');
  CREATE TYPE "public"."enum__properties_v_version_related_properties_property_type" AS ENUM('hotel', 'service-apartment');
  CREATE TABLE "properties_related_properties" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "property_type" "enum_properties_related_properties_property_type",
    "slug" varchar
  );

  CREATE TABLE "_properties_v_version_related_properties" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "property_type" "enum__properties_v_version_related_properties_property_type",
    "slug" varchar,
    "_uuid" varchar
  );

  DROP INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx";
  ALTER TABLE "properties_related_properties" ADD CONSTRAINT "properties_related_properties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_related_properties" ADD CONSTRAINT "_properties_v_version_related_properties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "properties_related_properties_order_idx" ON "properties_related_properties" USING btree ("_order");
  CREATE INDEX "properties_related_properties_parent_id_idx" ON "properties_related_properties" USING btree ("_parent_id");
  CREATE INDEX "_properties_v_version_related_properties_order_idx" ON "_properties_v_version_related_properties" USING btree ("_order");
  CREATE INDEX "_properties_v_version_related_properties_parent_id_idx" ON "_properties_v_version_related_properties" USING btree ("_parent_id");
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_url";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_width";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_height";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_mime_type";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_filesize";
  ALTER TABLE "media" DROP COLUMN "sizes_thumbnail_filename";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "properties_related_properties" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_properties_v_version_related_properties" LIMIT 1) THEN
      RAISE EXCEPTION 'property_related_cards rollback would discard related Property selections; clear them explicitly first';
    END IF;
  END $$;
  ALTER TABLE "properties_related_properties" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_related_properties" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "properties_related_properties" CASCADE;
  DROP TABLE "_properties_v_version_related_properties" CASCADE;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_url" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_width" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_height" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "sizes_thumbnail_filename" varchar;
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  DROP TYPE "public"."enum_properties_related_properties_property_type";
  DROP TYPE "public"."enum__properties_v_version_related_properties_property_type";`)
}
