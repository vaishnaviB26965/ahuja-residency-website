import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_venues_venue_type" AS ENUM('restaurant', 'banquet', 'meeting', 'event-space');
  CREATE TYPE "public"."enum_venues_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__venues_v_version_venue_type" AS ENUM('restaurant', 'banquet', 'meeting', 'event-space');
  CREATE TYPE "public"."enum__venues_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__venues_v_published_locale" AS ENUM('en', 'ja');
  CREATE TABLE "venues_images" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"key" varchar,
	"image_id" integer
  );

  CREATE TABLE "venues" (
	"id" serial PRIMARY KEY NOT NULL,
	"key" varchar,
	"venue_type" "enum_venues_venue_type",
	"property_id" integer,
	"import_source_system" varchar,
	"import_source_record_id" varchar,
	"import_source_url" varchar,
	"import_source_hash" varchar,
	"import_source_imported_at" timestamp(3) with time zone,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"_status" "enum_venues_status" DEFAULT 'draft'
  );

  CREATE TABLE "venues_locales" (
	"name" varchar,
	"summary" varchar,
	"id" serial PRIMARY KEY NOT NULL,
	"_locale" "_locales" NOT NULL,
	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_venues_v_version_images" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"key" varchar,
	"image_id" integer,
	"_uuid" varchar
  );

  CREATE TABLE "_venues_v" (
	"id" serial PRIMARY KEY NOT NULL,
	"parent_id" integer,
	"version_key" varchar,
	"version_venue_type" "enum__venues_v_version_venue_type",
	"version_property_id" integer,
	"version_import_source_system" varchar,
	"version_import_source_record_id" varchar,
	"version_import_source_url" varchar,
	"version_import_source_hash" varchar,
	"version_import_source_imported_at" timestamp(3) with time zone,
	"version_updated_at" timestamp(3) with time zone,
	"version_created_at" timestamp(3) with time zone,
	"version__status" "enum__venues_v_version_status" DEFAULT 'draft',
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"snapshot" boolean,
	"published_locale" "enum__venues_v_published_locale",
	"latest" boolean
  );

  CREATE TABLE "_venues_v_locales" (
	"version_name" varchar,
	"version_summary" varchar,
	"id" serial PRIMARY KEY NOT NULL,
	"_locale" "_locales" NOT NULL,
	"_parent_id" integer NOT NULL
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "venues_id" integer;
  ALTER TABLE "venues_images" ADD CONSTRAINT "venues_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "venues_images" ADD CONSTRAINT "venues_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."venues"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "venues" ADD CONSTRAINT "venues_property_id_properties_id_fk" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "venues_locales" ADD CONSTRAINT "venues_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."venues"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_venues_v_version_images" ADD CONSTRAINT "_venues_v_version_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_venues_v_version_images" ADD CONSTRAINT "_venues_v_version_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_venues_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_venues_v" ADD CONSTRAINT "_venues_v_parent_id_venues_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."venues"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_venues_v" ADD CONSTRAINT "_venues_v_version_property_id_properties_id_fk" FOREIGN KEY ("version_property_id") REFERENCES "public"."properties"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_venues_v_locales" ADD CONSTRAINT "_venues_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_venues_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "venues_images_order_idx" ON "venues_images" USING btree ("_order");
  CREATE INDEX "venues_images_parent_id_idx" ON "venues_images" USING btree ("_parent_id");
  CREATE INDEX "venues_images_image_idx" ON "venues_images" USING btree ("image_id");
  CREATE UNIQUE INDEX "venues_key_idx" ON "venues" USING btree ("key");
  CREATE INDEX "venues_property_idx" ON "venues" USING btree ("property_id");
  CREATE INDEX "venues_updated_at_idx" ON "venues" USING btree ("updated_at");
  CREATE INDEX "venues_created_at_idx" ON "venues" USING btree ("created_at");
  CREATE INDEX "venues__status_idx" ON "venues" USING btree ("_status");
  CREATE UNIQUE INDEX "venues_locales_locale_parent_id_unique" ON "venues_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_venues_v_version_images_order_idx" ON "_venues_v_version_images" USING btree ("_order");
  CREATE INDEX "_venues_v_version_images_parent_id_idx" ON "_venues_v_version_images" USING btree ("_parent_id");
  CREATE INDEX "_venues_v_version_images_image_idx" ON "_venues_v_version_images" USING btree ("image_id");
  CREATE INDEX "_venues_v_parent_idx" ON "_venues_v" USING btree ("parent_id");
  CREATE INDEX "_venues_v_version_version_key_idx" ON "_venues_v" USING btree ("version_key");
  CREATE INDEX "_venues_v_version_version_property_idx" ON "_venues_v" USING btree ("version_property_id");
  CREATE INDEX "_venues_v_version_version_updated_at_idx" ON "_venues_v" USING btree ("version_updated_at");
  CREATE INDEX "_venues_v_version_version_created_at_idx" ON "_venues_v" USING btree ("version_created_at");
  CREATE INDEX "_venues_v_version_version__status_idx" ON "_venues_v" USING btree ("version__status");
  CREATE INDEX "_venues_v_created_at_idx" ON "_venues_v" USING btree ("created_at");
  CREATE INDEX "_venues_v_updated_at_idx" ON "_venues_v" USING btree ("updated_at");
  CREATE INDEX "_venues_v_snapshot_idx" ON "_venues_v" USING btree ("snapshot");
  CREATE INDEX "_venues_v_published_locale_idx" ON "_venues_v" USING btree ("published_locale");
  CREATE INDEX "_venues_v_latest_idx" ON "_venues_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_venues_v_locales_locale_parent_id_unique" ON "_venues_v_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_venues_fk" FOREIGN KEY ("venues_id") REFERENCES "public"."venues"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_venues_id_idx" ON "payload_locked_documents_rels" USING btree ("venues_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "venues" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_venues_v" LIMIT 1) THEN
      RAISE EXCEPTION 'Venue rollback would discard published or draft Venue content or versions; use a reviewed corrective migration or restore instead';
    END IF;
  END $$;
  ALTER TABLE "venues_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "venues" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "venues_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_venues_v_version_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_venues_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_venues_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "venues_images" CASCADE;
  DROP TABLE "venues" CASCADE;
  DROP TABLE "venues_locales" CASCADE;
  DROP TABLE "_venues_v_version_images" CASCADE;
  DROP TABLE "_venues_v" CASCADE;
  DROP TABLE "_venues_v_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_venues_fk";

  DROP INDEX "payload_locked_documents_rels_venues_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "venues_id";
  DROP TYPE "public"."enum_venues_venue_type";
  DROP TYPE "public"."enum_venues_status";
  DROP TYPE "public"."enum__venues_v_version_venue_type";
  DROP TYPE "public"."enum__venues_v_version_status";
  DROP TYPE "public"."enum__venues_v_published_locale";`)
}
