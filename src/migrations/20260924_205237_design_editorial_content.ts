import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_redesign_faq_groups_key" AS ENUM('hotel-suites', 'service-apartments');
  CREATE TYPE "public"."enum__pages_v_version_redesign_faq_groups_key" AS ENUM('hotel-suites', 'service-apartments');
  ALTER TYPE "public"."enum_pages_page_key" ADD VALUE 'long-stays';
  ALTER TYPE "public"."enum__pages_v_version_page_key" ADD VALUE 'long-stays';
  CREATE TABLE "pages_redesign_faq_groups" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "key" "enum_pages_redesign_faq_groups_key",
    "open_first" boolean DEFAULT false
  );

  CREATE TABLE "pages_redesign_faq_groups_locales" (
    "title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_long_stay_audiences" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "pages_long_stay_audiences_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_long_stay_amenities" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "pages_long_stay_amenities_locales" (
    "label" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_long_stay_steps" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "pages_long_stay_steps_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "_pages_v_version_redesign_faq_groups" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "key" "enum__pages_v_version_redesign_faq_groups_key",
    "open_first" boolean DEFAULT false,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_version_redesign_faq_groups_locales" (
    "title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_version_long_stay_audiences" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_version_long_stay_audiences_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_version_long_stay_amenities" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_version_long_stay_amenities_locales" (
    "label" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_version_long_stay_steps" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_version_long_stay_steps_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  ALTER TABLE "properties" ADD COLUMN "redesign_listing_image_id" integer;
  ALTER TABLE "properties_locales" ADD COLUMN "redesign_summary" varchar;
  ALTER TABLE "properties_locales" ADD COLUMN "redesign_overview" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_redesign_listing_image_id" integer;
  ALTER TABLE "_properties_v_locales" ADD COLUMN "version_redesign_summary" varchar;
  ALTER TABLE "_properties_v_locales" ADD COLUMN "version_redesign_overview" varchar;
  ALTER TABLE "posts_locales" ADD COLUMN "redesign_excerpt" varchar;
  ALTER TABLE "_posts_v_locales" ADD COLUMN "version_redesign_excerpt" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_introduction" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_note" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_audiences_title" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_audiences_introduction" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_amenities_title" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_amenities_note" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_steps_title" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_contact_title" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_contact_description" varchar;
  ALTER TABLE "pages_locales" ADD COLUMN "long_stay_featured_title" varchar;
  ALTER TABLE "pages_rels" ADD COLUMN "properties_id" integer;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_introduction" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_note" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_audiences_title" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_audiences_introduction" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_amenities_title" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_amenities_note" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_steps_title" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_contact_title" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_contact_description" varchar;
  ALTER TABLE "_pages_v_locales" ADD COLUMN "version_long_stay_featured_title" varchar;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "properties_id" integer;
  ALTER TABLE "pages_redesign_faq_groups" ADD CONSTRAINT "pages_redesign_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_redesign_faq_groups_locales" ADD CONSTRAINT "pages_redesign_faq_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_redesign_faq_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_long_stay_audiences" ADD CONSTRAINT "pages_long_stay_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_long_stay_audiences_locales" ADD CONSTRAINT "pages_long_stay_audiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_long_stay_audiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_long_stay_amenities" ADD CONSTRAINT "pages_long_stay_amenities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_long_stay_amenities_locales" ADD CONSTRAINT "pages_long_stay_amenities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_long_stay_amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_long_stay_steps" ADD CONSTRAINT "pages_long_stay_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_long_stay_steps_locales" ADD CONSTRAINT "pages_long_stay_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_long_stay_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_redesign_faq_groups" ADD CONSTRAINT "_pages_v_version_redesign_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_redesign_faq_groups_locales" ADD CONSTRAINT "_pages_v_version_redesign_faq_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_redesign_faq_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_long_stay_audiences" ADD CONSTRAINT "_pages_v_version_long_stay_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_long_stay_audiences_locales" ADD CONSTRAINT "_pages_v_version_long_stay_audiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_long_stay_audiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_long_stay_amenities" ADD CONSTRAINT "_pages_v_version_long_stay_amenities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_long_stay_amenities_locales" ADD CONSTRAINT "_pages_v_version_long_stay_amenities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_long_stay_amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_long_stay_steps" ADD CONSTRAINT "_pages_v_version_long_stay_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_long_stay_steps_locales" ADD CONSTRAINT "_pages_v_version_long_stay_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_long_stay_steps"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_redesign_faq_groups_order_idx" ON "pages_redesign_faq_groups" USING btree ("_order");
  CREATE INDEX "pages_redesign_faq_groups_parent_id_idx" ON "pages_redesign_faq_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_redesign_faq_groups_locales_locale_parent_id_unique" ON "pages_redesign_faq_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_long_stay_audiences_order_idx" ON "pages_long_stay_audiences" USING btree ("_order");
  CREATE INDEX "pages_long_stay_audiences_parent_id_idx" ON "pages_long_stay_audiences" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_long_stay_audiences_locales_locale_parent_id_unique" ON "pages_long_stay_audiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_long_stay_amenities_order_idx" ON "pages_long_stay_amenities" USING btree ("_order");
  CREATE INDEX "pages_long_stay_amenities_parent_id_idx" ON "pages_long_stay_amenities" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_long_stay_amenities_locales_locale_parent_id_unique" ON "pages_long_stay_amenities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_long_stay_steps_order_idx" ON "pages_long_stay_steps" USING btree ("_order");
  CREATE INDEX "pages_long_stay_steps_parent_id_idx" ON "pages_long_stay_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_long_stay_steps_locales_locale_parent_id_unique" ON "pages_long_stay_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_redesign_faq_groups_order_idx" ON "_pages_v_version_redesign_faq_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_version_redesign_faq_groups_parent_id_idx" ON "_pages_v_version_redesign_faq_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_redesign_faq_groups_locales_locale_parent_i" ON "_pages_v_version_redesign_faq_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_long_stay_audiences_order_idx" ON "_pages_v_version_long_stay_audiences" USING btree ("_order");
  CREATE INDEX "_pages_v_version_long_stay_audiences_parent_id_idx" ON "_pages_v_version_long_stay_audiences" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_long_stay_audiences_locales_locale_parent_i" ON "_pages_v_version_long_stay_audiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_long_stay_amenities_order_idx" ON "_pages_v_version_long_stay_amenities" USING btree ("_order");
  CREATE INDEX "_pages_v_version_long_stay_amenities_parent_id_idx" ON "_pages_v_version_long_stay_amenities" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_long_stay_amenities_locales_locale_parent_i" ON "_pages_v_version_long_stay_amenities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_long_stay_steps_order_idx" ON "_pages_v_version_long_stay_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_version_long_stay_steps_parent_id_idx" ON "_pages_v_version_long_stay_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_long_stay_steps_locales_locale_parent_id_un" ON "_pages_v_version_long_stay_steps_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "properties" ADD CONSTRAINT "properties_redesign_listing_image_id_media_id_fk" FOREIGN KEY ("redesign_listing_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_properties_v" ADD CONSTRAINT "_properties_v_version_redesign_listing_image_id_media_id_fk" FOREIGN KEY ("version_redesign_listing_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_properties_fk" FOREIGN KEY ("properties_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_properties_fk" FOREIGN KEY ("properties_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "properties_redesign_listing_image_idx" ON "properties" USING btree ("redesign_listing_image_id");
  CREATE INDEX "_properties_v_version_version_redesign_listing_image_idx" ON "_properties_v" USING btree ("version_redesign_listing_image_id");
  CREATE INDEX "pages_rels_properties_id_idx" ON "pages_rels" USING btree ("properties_id");
  CREATE INDEX "_pages_v_rels_properties_id_idx" ON "_pages_v_rels" USING btree ("properties_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DO $$ BEGIN
    IF EXISTS (SELECT 1 FROM pages WHERE page_key = 'long-stays')
      OR EXISTS (SELECT 1 FROM _pages_v WHERE version_page_key = 'long-stays')
      OR EXISTS (SELECT 1 FROM pages_redesign_faq_groups)
      OR EXISTS (SELECT 1 FROM _pages_v_version_redesign_faq_groups)
      OR EXISTS (SELECT 1 FROM pages_long_stay_audiences)
      OR EXISTS (SELECT 1 FROM pages_long_stay_amenities)
      OR EXISTS (SELECT 1 FROM pages_long_stay_steps)
      OR EXISTS (SELECT 1 FROM _pages_v_version_long_stay_audiences)
      OR EXISTS (SELECT 1 FROM _pages_v_version_long_stay_amenities)
      OR EXISTS (SELECT 1 FROM _pages_v_version_long_stay_steps)
      OR EXISTS (SELECT 1 FROM pages_locales r, jsonb_each(to_jsonb(r)) e WHERE e.key LIKE 'long_stay_%' AND e.value <> 'null'::jsonb)
      OR EXISTS (SELECT 1 FROM _pages_v_locales r, jsonb_each(to_jsonb(r)) e WHERE e.key LIKE 'version_long_stay_%' AND e.value <> 'null'::jsonb)
      OR EXISTS (SELECT 1 FROM pages_rels WHERE properties_id IS NOT NULL)
      OR EXISTS (SELECT 1 FROM _pages_v_rels WHERE properties_id IS NOT NULL)
      OR EXISTS (SELECT 1 FROM properties WHERE redesign_listing_image_id IS NOT NULL)
      OR EXISTS (SELECT 1 FROM _properties_v WHERE version_redesign_listing_image_id IS NOT NULL)
      OR EXISTS (SELECT 1 FROM properties_locales WHERE redesign_summary IS NOT NULL OR redesign_overview IS NOT NULL)
      OR EXISTS (SELECT 1 FROM _properties_v_locales WHERE version_redesign_summary IS NOT NULL OR version_redesign_overview IS NOT NULL)
      OR EXISTS (SELECT 1 FROM posts_locales WHERE redesign_excerpt IS NOT NULL)
      OR EXISTS (SELECT 1 FROM _posts_v_locales WHERE version_redesign_excerpt IS NOT NULL)
    THEN RAISE EXCEPTION 'Export and explicitly clear design editorial content and versions before rollback';
    END IF;
  END $$;`)
  await db.execute(sql`
   ALTER TABLE "pages_redesign_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_redesign_faq_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_long_stay_audiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_long_stay_audiences_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_long_stay_amenities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_long_stay_amenities_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_long_stay_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_long_stay_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_redesign_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_redesign_faq_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_long_stay_audiences" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_long_stay_audiences_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_long_stay_amenities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_long_stay_amenities_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_long_stay_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_long_stay_steps_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_redesign_faq_groups" CASCADE;
  DROP TABLE "pages_redesign_faq_groups_locales" CASCADE;
  DROP TABLE "pages_long_stay_audiences" CASCADE;
  DROP TABLE "pages_long_stay_audiences_locales" CASCADE;
  DROP TABLE "pages_long_stay_amenities" CASCADE;
  DROP TABLE "pages_long_stay_amenities_locales" CASCADE;
  DROP TABLE "pages_long_stay_steps" CASCADE;
  DROP TABLE "pages_long_stay_steps_locales" CASCADE;
  DROP TABLE "_pages_v_version_redesign_faq_groups" CASCADE;
  DROP TABLE "_pages_v_version_redesign_faq_groups_locales" CASCADE;
  DROP TABLE "_pages_v_version_long_stay_audiences" CASCADE;
  DROP TABLE "_pages_v_version_long_stay_audiences_locales" CASCADE;
  DROP TABLE "_pages_v_version_long_stay_amenities" CASCADE;
  DROP TABLE "_pages_v_version_long_stay_amenities_locales" CASCADE;
  DROP TABLE "_pages_v_version_long_stay_steps" CASCADE;
  DROP TABLE "_pages_v_version_long_stay_steps_locales" CASCADE;
  ALTER TABLE "properties" DROP CONSTRAINT "properties_redesign_listing_image_id_media_id_fk";

  ALTER TABLE "_properties_v" DROP CONSTRAINT "_properties_v_version_redesign_listing_image_id_media_id_fk";

  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_properties_fk";

  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_properties_fk";

  ALTER TABLE "pages" ALTER COLUMN "page_key" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_page_key";
  CREATE TYPE "public"."enum_pages_page_key" AS ENUM('our-gallery', 'faqs', 'testimonials');
  ALTER TABLE "pages" ALTER COLUMN "page_key" SET DATA TYPE "public"."enum_pages_page_key" USING "page_key"::"public"."enum_pages_page_key";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_key" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_version_page_key";
  CREATE TYPE "public"."enum__pages_v_version_page_key" AS ENUM('our-gallery', 'faqs', 'testimonials');
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_key" SET DATA TYPE "public"."enum__pages_v_version_page_key" USING "version_page_key"::"public"."enum__pages_v_version_page_key";
  DROP INDEX "properties_redesign_listing_image_idx";
  DROP INDEX "_properties_v_version_version_redesign_listing_image_idx";
  DROP INDEX "pages_rels_properties_id_idx";
  DROP INDEX "_pages_v_rels_properties_id_idx";
  ALTER TABLE "properties" DROP COLUMN "redesign_listing_image_id";
  ALTER TABLE "properties_locales" DROP COLUMN "redesign_summary";
  ALTER TABLE "properties_locales" DROP COLUMN "redesign_overview";
  ALTER TABLE "_properties_v" DROP COLUMN "version_redesign_listing_image_id";
  ALTER TABLE "_properties_v_locales" DROP COLUMN "version_redesign_summary";
  ALTER TABLE "_properties_v_locales" DROP COLUMN "version_redesign_overview";
  ALTER TABLE "posts_locales" DROP COLUMN "redesign_excerpt";
  ALTER TABLE "_posts_v_locales" DROP COLUMN "version_redesign_excerpt";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_introduction";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_note";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_audiences_title";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_audiences_introduction";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_amenities_title";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_amenities_note";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_steps_title";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_contact_title";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_contact_description";
  ALTER TABLE "pages_locales" DROP COLUMN "long_stay_featured_title";
  ALTER TABLE "pages_rels" DROP COLUMN "properties_id";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_introduction";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_note";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_audiences_title";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_audiences_introduction";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_amenities_title";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_amenities_note";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_steps_title";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_contact_title";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_contact_description";
  ALTER TABLE "_pages_v_locales" DROP COLUMN "version_long_stay_featured_title";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "properties_id";
  DROP TYPE "public"."enum_pages_redesign_faq_groups_key";
  DROP TYPE "public"."enum__pages_v_version_redesign_faq_groups_key";`)
}
