import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_gallery_groups_key" AS ENUM('hotels', 'apartments');
  CREATE TYPE "public"."enum_pages_faq_groups_key" AS ENUM('hotel-suites', 'service-apartments');
  CREATE TYPE "public"."enum_pages_page_key" AS ENUM('our-gallery', 'faqs', 'testimonials');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_gallery_groups_key" AS ENUM('hotels', 'apartments');
  CREATE TYPE "public"."enum__pages_v_version_faq_groups_key" AS ENUM('hotel-suites', 'service-apartments');
  CREATE TYPE "public"."enum__pages_v_version_page_key" AS ENUM('our-gallery', 'faqs', 'testimonials');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('en', 'ja');
  CREATE TABLE "pages_gallery_groups" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"key" "enum_pages_gallery_groups_key"
  );

  CREATE TABLE "pages_gallery_groups_locales" (
	"title" varchar,
	"id" serial PRIMARY KEY NOT NULL,
	"_locale" "_locales" NOT NULL,
	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_faq_groups" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"key" "enum_pages_faq_groups_key",
	"open_first" boolean DEFAULT false
  );

  CREATE TABLE "pages_faq_groups_locales" (
	"title" varchar,
	"id" serial PRIMARY KEY NOT NULL,
	"_locale" "_locales" NOT NULL,
	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages" (
	"id" serial PRIMARY KEY NOT NULL,
	"page_key" "enum_pages_page_key",
	"hero_image_id" integer,
	"side_image_id" integer,
	"import_source_system" varchar,
	"import_source_record_id" varchar,
	"import_source_url" varchar,
	"import_source_hash" varchar,
	"import_source_imported_at" timestamp(3) with time zone,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"_status" "enum_pages_status" DEFAULT 'draft'
  );

  CREATE TABLE "pages_locales" (
	"title" varchar,
	"introduction_overline" varchar,
	"introduction_title" varchar,
	"seo_title" varchar,
	"seo_description" varchar,
	"id" serial PRIMARY KEY NOT NULL,
	"_locale" "_locales" NOT NULL,
	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "pages_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"media_id" integer,
	"faqs_id" integer,
	"testimonials_id" integer
  );

  CREATE TABLE "_pages_v_version_gallery_groups" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"key" "enum__pages_v_version_gallery_groups_key",
	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_version_gallery_groups_locales" (
	"title" varchar,
	"id" serial PRIMARY KEY NOT NULL,
	"_locale" "_locales" NOT NULL,
	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_version_faq_groups" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"key" "enum__pages_v_version_faq_groups_key",
	"open_first" boolean DEFAULT false,
	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_version_faq_groups_locales" (
	"title" varchar,
	"id" serial PRIMARY KEY NOT NULL,
	"_locale" "_locales" NOT NULL,
	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v" (
	"id" serial PRIMARY KEY NOT NULL,
	"parent_id" integer,
	"version_page_key" "enum__pages_v_version_page_key",
	"version_hero_image_id" integer,
	"version_side_image_id" integer,
	"version_import_source_system" varchar,
	"version_import_source_record_id" varchar,
	"version_import_source_url" varchar,
	"version_import_source_hash" varchar,
	"version_import_source_imported_at" timestamp(3) with time zone,
	"version_updated_at" timestamp(3) with time zone,
	"version_created_at" timestamp(3) with time zone,
	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"snapshot" boolean,
	"published_locale" "enum__pages_v_published_locale",
	"latest" boolean
  );

  CREATE TABLE "_pages_v_locales" (
	"version_title" varchar,
	"version_introduction_overline" varchar,
	"version_introduction_title" varchar,
	"version_seo_title" varchar,
	"version_seo_description" varchar,
	"id" serial PRIMARY KEY NOT NULL,
	"_locale" "_locales" NOT NULL,
	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"media_id" integer,
	"faqs_id" integer,
	"testimonials_id" integer
  );

  ALTER TABLE "testimonials_locales" ADD COLUMN "location" varchar;
  ALTER TABLE "_testimonials_v_locales" ADD COLUMN "version_location" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "contact_cta_phone_number" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_cta_phone_display" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_cta_background_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "contact_cta_image_id" integer;
  ALTER TABLE "site_settings_locales" ADD COLUMN "contact_cta_overline" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "contact_cta_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "contact_cta_description" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "contact_cta_contact_label" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "contact_cta_expert_label" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "contact_cta_image_alt" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_contact_cta_phone_number" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_contact_cta_phone_display" varchar;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_contact_cta_background_image_id" integer;
  ALTER TABLE "_site_settings_v" ADD COLUMN "version_contact_cta_image_id" integer;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_contact_cta_overline" varchar;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_contact_cta_title" varchar;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_contact_cta_description" varchar;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_contact_cta_contact_label" varchar;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_contact_cta_expert_label" varchar;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_contact_cta_image_alt" varchar;
  ALTER TABLE "pages_gallery_groups" ADD CONSTRAINT "pages_gallery_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_gallery_groups_locales" ADD CONSTRAINT "pages_gallery_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_gallery_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_faq_groups" ADD CONSTRAINT "pages_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_faq_groups_locales" ADD CONSTRAINT "pages_faq_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_faq_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_side_image_id_media_id_fk" FOREIGN KEY ("side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_gallery_groups" ADD CONSTRAINT "_pages_v_version_gallery_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_gallery_groups_locales" ADD CONSTRAINT "_pages_v_version_gallery_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_gallery_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_faq_groups" ADD CONSTRAINT "_pages_v_version_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_faq_groups_locales" ADD CONSTRAINT "_pages_v_version_faq_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_faq_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_side_image_id_media_id_fk" FOREIGN KEY ("version_side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_gallery_groups_order_idx" ON "pages_gallery_groups" USING btree ("_order");
  CREATE INDEX "pages_gallery_groups_parent_id_idx" ON "pages_gallery_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_gallery_groups_locales_locale_parent_id_unique" ON "pages_gallery_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_faq_groups_order_idx" ON "pages_faq_groups" USING btree ("_order");
  CREATE INDEX "pages_faq_groups_parent_id_idx" ON "pages_faq_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_faq_groups_locales_locale_parent_id_unique" ON "pages_faq_groups_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_page_key_idx" ON "pages" USING btree ("page_key");
  CREATE INDEX "pages_hero_image_idx" ON "pages" USING btree ("hero_image_id");
  CREATE INDEX "pages_side_image_idx" ON "pages" USING btree ("side_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id");
  CREATE INDEX "pages_rels_faqs_id_idx" ON "pages_rels" USING btree ("faqs_id");
  CREATE INDEX "pages_rels_testimonials_id_idx" ON "pages_rels" USING btree ("testimonials_id");
  CREATE INDEX "_pages_v_version_gallery_groups_order_idx" ON "_pages_v_version_gallery_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_version_gallery_groups_parent_id_idx" ON "_pages_v_version_gallery_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_gallery_groups_locales_locale_parent_id_uni" ON "_pages_v_version_gallery_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_faq_groups_order_idx" ON "_pages_v_version_faq_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_version_faq_groups_parent_id_idx" ON "_pages_v_version_faq_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_faq_groups_locales_locale_parent_id_unique" ON "_pages_v_version_faq_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_page_key_idx" ON "_pages_v" USING btree ("version_page_key");
  CREATE INDEX "_pages_v_version_version_hero_image_idx" ON "_pages_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pages_v_version_version_side_image_idx" ON "_pages_v" USING btree ("version_side_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_rels_faqs_id_idx" ON "_pages_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_pages_v_rels_testimonials_id_idx" ON "_pages_v_rels" USING btree ("testimonials_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_contact_cta_background_image_id_media_id_fk" FOREIGN KEY ("contact_cta_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_contact_cta_image_id_media_id_fk" FOREIGN KEY ("contact_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_contact_cta_background_image_id_media_id_fk" FOREIGN KEY ("version_contact_cta_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_contact_cta_image_id_media_id_fk" FOREIGN KEY ("version_contact_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "site_settings_contact_cta_contact_cta_background_image_idx" ON "site_settings" USING btree ("contact_cta_background_image_id");
  CREATE INDEX "site_settings_contact_cta_contact_cta_image_idx" ON "site_settings" USING btree ("contact_cta_image_id");
  CREATE INDEX "_site_settings_v_version_contact_cta_version_contact_cta_idx" ON "_site_settings_v" USING btree ("version_contact_cta_background_image_id");
  CREATE INDEX "_site_settings_v_version_contact_cta_version_contact_c_1_idx" ON "_site_settings_v" USING btree ("version_contact_cta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "pages" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_pages_v" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "testimonials_locales" WHERE "location" IS NOT NULL LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_testimonials_v_locales" WHERE "version_location" IS NOT NULL LIMIT 1)
      OR EXISTS (
        SELECT 1 FROM "site_settings"
        WHERE "contact_cta_phone_number" IS NOT NULL
          OR "contact_cta_phone_display" IS NOT NULL
          OR "contact_cta_background_image_id" IS NOT NULL
          OR "contact_cta_image_id" IS NOT NULL
        LIMIT 1
      )
      OR EXISTS (
        SELECT 1 FROM "site_settings_locales"
        WHERE "contact_cta_overline" IS NOT NULL
          OR "contact_cta_title" IS NOT NULL
          OR "contact_cta_description" IS NOT NULL
          OR "contact_cta_contact_label" IS NOT NULL
          OR "contact_cta_expert_label" IS NOT NULL
          OR "contact_cta_image_alt" IS NOT NULL
        LIMIT 1
      ) THEN
      RAISE EXCEPTION 'Resource rollback would discard Page, Testimonial location, or shared contact content; use a reviewed corrective migration or restore instead';
    END IF;
  END $$;
  ALTER TABLE "pages_gallery_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_gallery_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_faq_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_gallery_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_gallery_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_faq_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_gallery_groups" CASCADE;
  DROP TABLE "pages_gallery_groups_locales" CASCADE;
  DROP TABLE "pages_faq_groups" CASCADE;
  DROP TABLE "pages_faq_groups_locales" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_version_gallery_groups" CASCADE;
  DROP TABLE "_pages_v_version_gallery_groups_locales" CASCADE;
  DROP TABLE "_pages_v_version_faq_groups" CASCADE;
  DROP TABLE "_pages_v_version_faq_groups_locales" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_pages_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_contact_cta_background_image_id_media_id_fk";

  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_contact_cta_image_id_media_id_fk";

  ALTER TABLE "_site_settings_v" DROP CONSTRAINT "_site_settings_v_version_contact_cta_background_image_id_media_id_fk";

  ALTER TABLE "_site_settings_v" DROP CONSTRAINT "_site_settings_v_version_contact_cta_image_id_media_id_fk";

  DROP INDEX "payload_locked_documents_rels_pages_id_idx";
  DROP INDEX "site_settings_contact_cta_contact_cta_background_image_idx";
  DROP INDEX "site_settings_contact_cta_contact_cta_image_idx";
  DROP INDEX "_site_settings_v_version_contact_cta_version_contact_cta_idx";
  DROP INDEX "_site_settings_v_version_contact_cta_version_contact_c_1_idx";
  ALTER TABLE "testimonials_locales" DROP COLUMN "location";
  ALTER TABLE "_testimonials_v_locales" DROP COLUMN "version_location";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pages_id";
  ALTER TABLE "site_settings" DROP COLUMN "contact_cta_phone_number";
  ALTER TABLE "site_settings" DROP COLUMN "contact_cta_phone_display";
  ALTER TABLE "site_settings" DROP COLUMN "contact_cta_background_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "contact_cta_image_id";
  ALTER TABLE "site_settings_locales" DROP COLUMN "contact_cta_overline";
  ALTER TABLE "site_settings_locales" DROP COLUMN "contact_cta_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "contact_cta_description";
  ALTER TABLE "site_settings_locales" DROP COLUMN "contact_cta_contact_label";
  ALTER TABLE "site_settings_locales" DROP COLUMN "contact_cta_expert_label";
  ALTER TABLE "site_settings_locales" DROP COLUMN "contact_cta_image_alt";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_contact_cta_phone_number";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_contact_cta_phone_display";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_contact_cta_background_image_id";
  ALTER TABLE "_site_settings_v" DROP COLUMN "version_contact_cta_image_id";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_contact_cta_overline";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_contact_cta_title";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_contact_cta_description";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_contact_cta_contact_label";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_contact_cta_expert_label";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_contact_cta_image_alt";
  DROP TYPE "public"."enum_pages_gallery_groups_key";
  DROP TYPE "public"."enum_pages_faq_groups_key";
  DROP TYPE "public"."enum_pages_page_key";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_gallery_groups_key";
  DROP TYPE "public"."enum__pages_v_version_faq_groups_key";
  DROP TYPE "public"."enum__pages_v_version_page_key";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";`)
}
