import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_web_stories_slides_text_position" AS ENUM('top', 'middle', 'bottom');
  CREATE TYPE "public"."enum_web_stories_slides_text_tone" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_web_stories_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_position" AS ENUM('top', 'middle', 'bottom');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_tone" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__web_stories_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__web_stories_v_published_locale" AS ENUM('en', 'ja');
  CREATE TABLE "web_stories_slides" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"image_id" integer,
	"image_alt" varchar,
	"heading" varchar,
	"body" varchar,
	"text_position" "enum_web_stories_slides_text_position" DEFAULT 'bottom',
	"text_tone" "enum_web_stories_slides_text_tone" DEFAULT 'light',
	"duration_seconds" numeric,
	"cta_label" varchar,
	"cta_url" varchar
  );

  CREATE TABLE "web_stories" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar,
	"slug" varchar,
	"sort_order" numeric,
	"poster_image_id" integer,
	"publisher_logo_id" integer,
	"seo_title" varchar,
	"seo_description" varchar,
	"import_source_system" varchar,
	"import_source_record_id" varchar,
	"import_source_url" varchar,
	"import_source_hash" varchar,
	"import_source_imported_at" timestamp(3) with time zone,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"_status" "enum_web_stories_status" DEFAULT 'draft'
  );

  CREATE TABLE "web_stories_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"media_id" integer
  );

  CREATE TABLE "_web_stories_v_version_slides" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"image_id" integer,
	"image_alt" varchar,
	"heading" varchar,
	"body" varchar,
	"text_position" "enum__web_stories_v_version_slides_text_position" DEFAULT 'bottom',
	"text_tone" "enum__web_stories_v_version_slides_text_tone" DEFAULT 'light',
	"duration_seconds" numeric,
	"cta_label" varchar,
	"cta_url" varchar,
	"_uuid" varchar
  );

  CREATE TABLE "_web_stories_v" (
	"id" serial PRIMARY KEY NOT NULL,
	"parent_id" integer,
	"version_title" varchar,
	"version_slug" varchar,
	"version_sort_order" numeric,
	"version_poster_image_id" integer,
	"version_publisher_logo_id" integer,
	"version_seo_title" varchar,
	"version_seo_description" varchar,
	"version_import_source_system" varchar,
	"version_import_source_record_id" varchar,
	"version_import_source_url" varchar,
	"version_import_source_hash" varchar,
	"version_import_source_imported_at" timestamp(3) with time zone,
	"version_updated_at" timestamp(3) with time zone,
	"version_created_at" timestamp(3) with time zone,
	"version__status" "enum__web_stories_v_version_status" DEFAULT 'draft',
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"snapshot" boolean,
	"published_locale" "enum__web_stories_v_published_locale",
	"latest" boolean
  );

  CREATE TABLE "_web_stories_v_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"media_id" integer
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "web_stories_id" integer;
  ALTER TABLE "web_stories_slides" ADD CONSTRAINT "web_stories_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "web_stories_slides" ADD CONSTRAINT "web_stories_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."web_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "web_stories" ADD CONSTRAINT "web_stories_poster_image_id_media_id_fk" FOREIGN KEY ("poster_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "web_stories" ADD CONSTRAINT "web_stories_publisher_logo_id_media_id_fk" FOREIGN KEY ("publisher_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "web_stories_rels" ADD CONSTRAINT "web_stories_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."web_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "web_stories_rels" ADD CONSTRAINT "web_stories_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_web_stories_v_version_slides" ADD CONSTRAINT "_web_stories_v_version_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_web_stories_v_version_slides" ADD CONSTRAINT "_web_stories_v_version_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_web_stories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_web_stories_v" ADD CONSTRAINT "_web_stories_v_parent_id_web_stories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."web_stories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_web_stories_v" ADD CONSTRAINT "_web_stories_v_version_poster_image_id_media_id_fk" FOREIGN KEY ("version_poster_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_web_stories_v" ADD CONSTRAINT "_web_stories_v_version_publisher_logo_id_media_id_fk" FOREIGN KEY ("version_publisher_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_web_stories_v_rels" ADD CONSTRAINT "_web_stories_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_web_stories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_web_stories_v_rels" ADD CONSTRAINT "_web_stories_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "web_stories_slides_order_idx" ON "web_stories_slides" USING btree ("_order");
  CREATE INDEX "web_stories_slides_parent_id_idx" ON "web_stories_slides" USING btree ("_parent_id");
  CREATE INDEX "web_stories_slides_image_idx" ON "web_stories_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "web_stories_slug_idx" ON "web_stories" USING btree ("slug");
  CREATE UNIQUE INDEX "web_stories_sort_order_idx" ON "web_stories" USING btree ("sort_order");
  CREATE INDEX "web_stories_poster_image_idx" ON "web_stories" USING btree ("poster_image_id");
  CREATE INDEX "web_stories_publisher_logo_idx" ON "web_stories" USING btree ("publisher_logo_id");
  CREATE INDEX "web_stories_updated_at_idx" ON "web_stories" USING btree ("updated_at");
  CREATE INDEX "web_stories_created_at_idx" ON "web_stories" USING btree ("created_at");
  CREATE INDEX "web_stories__status_idx" ON "web_stories" USING btree ("_status");
  CREATE INDEX "web_stories_rels_order_idx" ON "web_stories_rels" USING btree ("order");
  CREATE INDEX "web_stories_rels_parent_idx" ON "web_stories_rels" USING btree ("parent_id");
  CREATE INDEX "web_stories_rels_path_idx" ON "web_stories_rels" USING btree ("path");
  CREATE INDEX "web_stories_rels_media_id_idx" ON "web_stories_rels" USING btree ("media_id");
  CREATE INDEX "_web_stories_v_version_slides_order_idx" ON "_web_stories_v_version_slides" USING btree ("_order");
  CREATE INDEX "_web_stories_v_version_slides_parent_id_idx" ON "_web_stories_v_version_slides" USING btree ("_parent_id");
  CREATE INDEX "_web_stories_v_version_slides_image_idx" ON "_web_stories_v_version_slides" USING btree ("image_id");
  CREATE INDEX "_web_stories_v_parent_idx" ON "_web_stories_v" USING btree ("parent_id");
  CREATE INDEX "_web_stories_v_version_version_slug_idx" ON "_web_stories_v" USING btree ("version_slug");
  CREATE INDEX "_web_stories_v_version_version_sort_order_idx" ON "_web_stories_v" USING btree ("version_sort_order");
  CREATE INDEX "_web_stories_v_version_version_poster_image_idx" ON "_web_stories_v" USING btree ("version_poster_image_id");
  CREATE INDEX "_web_stories_v_version_version_publisher_logo_idx" ON "_web_stories_v" USING btree ("version_publisher_logo_id");
  CREATE INDEX "_web_stories_v_version_version_updated_at_idx" ON "_web_stories_v" USING btree ("version_updated_at");
  CREATE INDEX "_web_stories_v_version_version_created_at_idx" ON "_web_stories_v" USING btree ("version_created_at");
  CREATE INDEX "_web_stories_v_version_version__status_idx" ON "_web_stories_v" USING btree ("version__status");
  CREATE INDEX "_web_stories_v_created_at_idx" ON "_web_stories_v" USING btree ("created_at");
  CREATE INDEX "_web_stories_v_updated_at_idx" ON "_web_stories_v" USING btree ("updated_at");
  CREATE INDEX "_web_stories_v_snapshot_idx" ON "_web_stories_v" USING btree ("snapshot");
  CREATE INDEX "_web_stories_v_published_locale_idx" ON "_web_stories_v" USING btree ("published_locale");
  CREATE INDEX "_web_stories_v_latest_idx" ON "_web_stories_v" USING btree ("latest");
  CREATE INDEX "_web_stories_v_rels_order_idx" ON "_web_stories_v_rels" USING btree ("order");
  CREATE INDEX "_web_stories_v_rels_parent_idx" ON "_web_stories_v_rels" USING btree ("parent_id");
  CREATE INDEX "_web_stories_v_rels_path_idx" ON "_web_stories_v_rels" USING btree ("path");
  CREATE INDEX "_web_stories_v_rels_media_id_idx" ON "_web_stories_v_rels" USING btree ("media_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_web_stories_fk" FOREIGN KEY ("web_stories_id") REFERENCES "public"."web_stories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_web_stories_id_idx" ON "payload_locked_documents_rels" USING btree ("web_stories_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "web_stories" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_web_stories_v" LIMIT 1) THEN
      RAISE EXCEPTION 'Web Story rollback would discard published or draft Story content or versions; use a reviewed corrective migration or restore instead';
    END IF;
  END $$;
  ALTER TABLE "web_stories_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "web_stories" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "web_stories_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_web_stories_v_version_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_web_stories_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_web_stories_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "web_stories_slides" CASCADE;
  DROP TABLE "web_stories" CASCADE;
  DROP TABLE "web_stories_rels" CASCADE;
  DROP TABLE "_web_stories_v_version_slides" CASCADE;
  DROP TABLE "_web_stories_v" CASCADE;
  DROP TABLE "_web_stories_v_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_web_stories_fk";

  DROP INDEX "payload_locked_documents_rels_web_stories_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "web_stories_id";
  DROP TYPE "public"."enum_web_stories_slides_text_position";
  DROP TYPE "public"."enum_web_stories_slides_text_tone";
  DROP TYPE "public"."enum_web_stories_status";
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_position";
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_tone";
  DROP TYPE "public"."enum__web_stories_v_version_status";
  DROP TYPE "public"."enum__web_stories_v_published_locale";`)
}
