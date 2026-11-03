import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_homepage_stay_types_items_href" AS ENUM('/hotels/', '/service-apartments/');
  CREATE TYPE "public"."enum_homepage_journeys_items_href" AS ENUM('/food-beverages/', '/restaurants-banquet/');
  CREATE TYPE "public"."enum_homepage_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_v_version_stay_types_items_href" AS ENUM('/hotels/', '/service-apartments/');
  CREATE TYPE "public"."enum__homepage_v_version_journeys_items_href" AS ENUM('/food-beverages/', '/restaurants-banquet/');
  CREATE TYPE "public"."enum__homepage_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_v_published_locale" AS ENUM('en', 'ja');
  CREATE TABLE "homepage_hero_slides" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "image_id" integer
  );

  CREATE TABLE "homepage_hero_slides_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "homepage_story_statistics" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "homepage_story_statistics_locales" (
    "value" varchar,
    "label" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "homepage_story_press" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "image_id" integer
  );

  CREATE TABLE "homepage_story_press_locales" (
    "name" varchar,
    "quote" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "homepage_stay_types_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "href" "enum_homepage_stay_types_items_href",
    "image_id" integer
  );

  CREATE TABLE "homepage_stay_types_items_locales" (
    "eyebrow" varchar,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "image_alt" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "homepage_managed_housing_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "homepage_managed_housing_items_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "homepage_expectations_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "homepage_expectations_items_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "homepage_testimonials_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "homepage_testimonials_items_locales" (
    "quote" varchar,
    "property" varchar,
    "source" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "homepage_journeys_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "href" "enum_homepage_journeys_items_href",
    "image_id" integer
  );

  CREATE TABLE "homepage_journeys_items_locales" (
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "image_alt" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "homepage" (
    "id" serial PRIMARY KEY NOT NULL,
    "managed_housing_image_id" integer,
    "faqs_phone_number" varchar,
    "_status" "enum_homepage_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "homepage_locales" (
    "hero_pause_slideshow" varchar,
    "hero_play_slideshow" varchar,
    "story_title" varchar,
    "story_description" varchar,
    "story_more_about_us" varchar,
    "story_featured_title" varchar,
    "stay_types_title" varchar,
    "managed_housing_title" varchar,
    "managed_housing_description" varchar,
    "managed_housing_image_alt" varchar,
    "managed_housing_link_label" varchar,
    "properties_title" varchar,
    "properties_view_all" varchar,
    "properties_view_property" varchar,
    "properties_hotel_label" varchar,
    "properties_apartment_label" varchar,
    "properties_previous" varchar,
    "properties_next" varchar,
    "properties_carousel_label" varchar,
    "expectations_title" varchar,
    "testimonials_title" varchar,
    "testimonials_description" varchar,
    "testimonials_rating_label" varchar,
    "journeys_aria_label" varchar,
    "faqs_title" varchar,
    "faqs_view_all" varchar,
    "faqs_contact_label" varchar,
    "faqs_phone_display" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v_version_hero_slides" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_v_version_hero_slides_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v_version_story_statistics" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_v_version_story_statistics_locales" (
    "value" varchar,
    "label" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v_version_story_press" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_v_version_story_press_locales" (
    "name" varchar,
    "quote" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v_version_stay_types_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "href" "enum__homepage_v_version_stay_types_items_href",
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_v_version_stay_types_items_locales" (
    "eyebrow" varchar,
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "image_alt" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v_version_managed_housing_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_v_version_managed_housing_items_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v_version_expectations_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_v_version_expectations_items_locales" (
    "title" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v_version_testimonials_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_v_version_testimonials_items_locales" (
    "quote" varchar,
    "property" varchar,
    "source" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v_version_journeys_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "href" "enum__homepage_v_version_journeys_items_href",
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_v_version_journeys_items_locales" (
    "title" varchar,
    "description" varchar,
    "link_label" varchar,
    "image_alt" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version_managed_housing_image_id" integer,
    "version_faqs_phone_number" varchar,
    "version__status" "enum__homepage_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__homepage_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_homepage_v_locales" (
    "version_hero_pause_slideshow" varchar,
    "version_hero_play_slideshow" varchar,
    "version_story_title" varchar,
    "version_story_description" varchar,
    "version_story_more_about_us" varchar,
    "version_story_featured_title" varchar,
    "version_stay_types_title" varchar,
    "version_managed_housing_title" varchar,
    "version_managed_housing_description" varchar,
    "version_managed_housing_image_alt" varchar,
    "version_managed_housing_link_label" varchar,
    "version_properties_title" varchar,
    "version_properties_view_all" varchar,
    "version_properties_view_property" varchar,
    "version_properties_hotel_label" varchar,
    "version_properties_apartment_label" varchar,
    "version_properties_previous" varchar,
    "version_properties_next" varchar,
    "version_properties_carousel_label" varchar,
    "version_expectations_title" varchar,
    "version_testimonials_title" varchar,
    "version_testimonials_description" varchar,
    "version_testimonials_rating_label" varchar,
    "version_journeys_aria_label" varchar,
    "version_faqs_title" varchar,
    "version_faqs_view_all" varchar,
    "version_faqs_contact_label" varchar,
    "version_faqs_phone_display" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  ALTER TABLE "homepage_hero_slides" ADD CONSTRAINT "homepage_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_hero_slides" ADD CONSTRAINT "homepage_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_hero_slides_locales" ADD CONSTRAINT "homepage_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_story_statistics" ADD CONSTRAINT "homepage_story_statistics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_story_statistics_locales" ADD CONSTRAINT "homepage_story_statistics_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_story_statistics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_story_press" ADD CONSTRAINT "homepage_story_press_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_story_press" ADD CONSTRAINT "homepage_story_press_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_story_press_locales" ADD CONSTRAINT "homepage_story_press_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_story_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_stay_types_items" ADD CONSTRAINT "homepage_stay_types_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_stay_types_items" ADD CONSTRAINT "homepage_stay_types_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_stay_types_items_locales" ADD CONSTRAINT "homepage_stay_types_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_stay_types_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_managed_housing_items" ADD CONSTRAINT "homepage_managed_housing_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_managed_housing_items_locales" ADD CONSTRAINT "homepage_managed_housing_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_managed_housing_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_expectations_items" ADD CONSTRAINT "homepage_expectations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_expectations_items_locales" ADD CONSTRAINT "homepage_expectations_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_expectations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_testimonials_items" ADD CONSTRAINT "homepage_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_testimonials_items_locales" ADD CONSTRAINT "homepage_testimonials_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_testimonials_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_journeys_items" ADD CONSTRAINT "homepage_journeys_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_journeys_items" ADD CONSTRAINT "homepage_journeys_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_journeys_items_locales" ADD CONSTRAINT "homepage_journeys_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_journeys_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage" ADD CONSTRAINT "homepage_managed_housing_image_id_media_id_fk" FOREIGN KEY ("managed_housing_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_locales" ADD CONSTRAINT "homepage_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_hero_slides" ADD CONSTRAINT "_homepage_v_version_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_hero_slides" ADD CONSTRAINT "_homepage_v_version_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_hero_slides_locales" ADD CONSTRAINT "_homepage_v_version_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_version_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_story_statistics" ADD CONSTRAINT "_homepage_v_version_story_statistics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_story_statistics_locales" ADD CONSTRAINT "_homepage_v_version_story_statistics_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_version_story_statistics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_story_press" ADD CONSTRAINT "_homepage_v_version_story_press_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_story_press" ADD CONSTRAINT "_homepage_v_version_story_press_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_story_press_locales" ADD CONSTRAINT "_homepage_v_version_story_press_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_version_story_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_stay_types_items" ADD CONSTRAINT "_homepage_v_version_stay_types_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_stay_types_items" ADD CONSTRAINT "_homepage_v_version_stay_types_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_stay_types_items_locales" ADD CONSTRAINT "_homepage_v_version_stay_types_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_version_stay_types_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_managed_housing_items" ADD CONSTRAINT "_homepage_v_version_managed_housing_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_managed_housing_items_locales" ADD CONSTRAINT "_homepage_v_version_managed_housing_items_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_version_managed_housing_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_expectations_items" ADD CONSTRAINT "_homepage_v_version_expectations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_expectations_items_locales" ADD CONSTRAINT "_homepage_v_version_expectations_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_version_expectations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_testimonials_items" ADD CONSTRAINT "_homepage_v_version_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_testimonials_items_locales" ADD CONSTRAINT "_homepage_v_version_testimonials_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_version_testimonials_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_journeys_items" ADD CONSTRAINT "_homepage_v_version_journeys_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_journeys_items" ADD CONSTRAINT "_homepage_v_version_journeys_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_version_journeys_items_locales" ADD CONSTRAINT "_homepage_v_version_journeys_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_version_journeys_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v" ADD CONSTRAINT "_homepage_v_version_managed_housing_image_id_media_id_fk" FOREIGN KEY ("version_managed_housing_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_locales" ADD CONSTRAINT "_homepage_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "homepage_hero_slides_order_idx" ON "homepage_hero_slides" USING btree ("_order");
  CREATE INDEX "homepage_hero_slides_parent_id_idx" ON "homepage_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "homepage_hero_slides_image_idx" ON "homepage_hero_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_hero_slides_locales_locale_parent_id_unique" ON "homepage_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_story_statistics_order_idx" ON "homepage_story_statistics" USING btree ("_order");
  CREATE INDEX "homepage_story_statistics_parent_id_idx" ON "homepage_story_statistics" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_story_statistics_locales_locale_parent_id_unique" ON "homepage_story_statistics_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_story_press_order_idx" ON "homepage_story_press" USING btree ("_order");
  CREATE INDEX "homepage_story_press_parent_id_idx" ON "homepage_story_press" USING btree ("_parent_id");
  CREATE INDEX "homepage_story_press_image_idx" ON "homepage_story_press" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_story_press_locales_locale_parent_id_unique" ON "homepage_story_press_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_stay_types_items_order_idx" ON "homepage_stay_types_items" USING btree ("_order");
  CREATE INDEX "homepage_stay_types_items_parent_id_idx" ON "homepage_stay_types_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_stay_types_items_image_idx" ON "homepage_stay_types_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_stay_types_items_locales_locale_parent_id_unique" ON "homepage_stay_types_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_managed_housing_items_order_idx" ON "homepage_managed_housing_items" USING btree ("_order");
  CREATE INDEX "homepage_managed_housing_items_parent_id_idx" ON "homepage_managed_housing_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_managed_housing_items_locales_locale_parent_id_uniq" ON "homepage_managed_housing_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_expectations_items_order_idx" ON "homepage_expectations_items" USING btree ("_order");
  CREATE INDEX "homepage_expectations_items_parent_id_idx" ON "homepage_expectations_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_expectations_items_locales_locale_parent_id_unique" ON "homepage_expectations_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_testimonials_items_order_idx" ON "homepage_testimonials_items" USING btree ("_order");
  CREATE INDEX "homepage_testimonials_items_parent_id_idx" ON "homepage_testimonials_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_testimonials_items_locales_locale_parent_id_unique" ON "homepage_testimonials_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_journeys_items_order_idx" ON "homepage_journeys_items" USING btree ("_order");
  CREATE INDEX "homepage_journeys_items_parent_id_idx" ON "homepage_journeys_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_journeys_items_image_idx" ON "homepage_journeys_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_journeys_items_locales_locale_parent_id_unique" ON "homepage_journeys_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_managed_housing_managed_housing_image_idx" ON "homepage" USING btree ("managed_housing_image_id");
  CREATE INDEX "homepage__status_idx" ON "homepage" USING btree ("_status");
  CREATE UNIQUE INDEX "homepage_locales_locale_parent_id_unique" ON "homepage_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_hero_slides_order_idx" ON "_homepage_v_version_hero_slides" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_hero_slides_parent_id_idx" ON "_homepage_v_version_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_hero_slides_image_idx" ON "_homepage_v_version_hero_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_version_hero_slides_locales_locale_parent_id_uni" ON "_homepage_v_version_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_story_statistics_order_idx" ON "_homepage_v_version_story_statistics" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_story_statistics_parent_id_idx" ON "_homepage_v_version_story_statistics" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_version_story_statistics_locales_locale_parent_i" ON "_homepage_v_version_story_statistics_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_story_press_order_idx" ON "_homepage_v_version_story_press" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_story_press_parent_id_idx" ON "_homepage_v_version_story_press" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_story_press_image_idx" ON "_homepage_v_version_story_press" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_version_story_press_locales_locale_parent_id_uni" ON "_homepage_v_version_story_press_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_stay_types_items_order_idx" ON "_homepage_v_version_stay_types_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_stay_types_items_parent_id_idx" ON "_homepage_v_version_stay_types_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_stay_types_items_image_idx" ON "_homepage_v_version_stay_types_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_version_stay_types_items_locales_locale_parent_i" ON "_homepage_v_version_stay_types_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_managed_housing_items_order_idx" ON "_homepage_v_version_managed_housing_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_managed_housing_items_parent_id_idx" ON "_homepage_v_version_managed_housing_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_version_managed_housing_items_locales_locale_par" ON "_homepage_v_version_managed_housing_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_expectations_items_order_idx" ON "_homepage_v_version_expectations_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_expectations_items_parent_id_idx" ON "_homepage_v_version_expectations_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_version_expectations_items_locales_locale_parent" ON "_homepage_v_version_expectations_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_testimonials_items_order_idx" ON "_homepage_v_version_testimonials_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_testimonials_items_parent_id_idx" ON "_homepage_v_version_testimonials_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_version_testimonials_items_locales_locale_parent" ON "_homepage_v_version_testimonials_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_journeys_items_order_idx" ON "_homepage_v_version_journeys_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_version_journeys_items_parent_id_idx" ON "_homepage_v_version_journeys_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_journeys_items_image_idx" ON "_homepage_v_version_journeys_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_version_journeys_items_locales_locale_parent_id_" ON "_homepage_v_version_journeys_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_version_managed_housing_version_managed_hous_idx" ON "_homepage_v" USING btree ("version_managed_housing_image_id");
  CREATE INDEX "_homepage_v_version_version__status_idx" ON "_homepage_v" USING btree ("version__status");
  CREATE INDEX "_homepage_v_created_at_idx" ON "_homepage_v" USING btree ("created_at");
  CREATE INDEX "_homepage_v_updated_at_idx" ON "_homepage_v" USING btree ("updated_at");
  CREATE INDEX "_homepage_v_snapshot_idx" ON "_homepage_v" USING btree ("snapshot");
  CREATE INDEX "_homepage_v_published_locale_idx" ON "_homepage_v" USING btree ("published_locale");
  CREATE INDEX "_homepage_v_latest_idx" ON "_homepage_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_homepage_v_locales_locale_parent_id_unique" ON "_homepage_v_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "homepage_hero_slides" CASCADE;
  DROP TABLE "homepage_hero_slides_locales" CASCADE;
  DROP TABLE "homepage_story_statistics" CASCADE;
  DROP TABLE "homepage_story_statistics_locales" CASCADE;
  DROP TABLE "homepage_story_press" CASCADE;
  DROP TABLE "homepage_story_press_locales" CASCADE;
  DROP TABLE "homepage_stay_types_items" CASCADE;
  DROP TABLE "homepage_stay_types_items_locales" CASCADE;
  DROP TABLE "homepage_managed_housing_items" CASCADE;
  DROP TABLE "homepage_managed_housing_items_locales" CASCADE;
  DROP TABLE "homepage_expectations_items" CASCADE;
  DROP TABLE "homepage_expectations_items_locales" CASCADE;
  DROP TABLE "homepage_testimonials_items" CASCADE;
  DROP TABLE "homepage_testimonials_items_locales" CASCADE;
  DROP TABLE "homepage_journeys_items" CASCADE;
  DROP TABLE "homepage_journeys_items_locales" CASCADE;
  DROP TABLE "homepage" CASCADE;
  DROP TABLE "homepage_locales" CASCADE;
  DROP TABLE "_homepage_v_version_hero_slides" CASCADE;
  DROP TABLE "_homepage_v_version_hero_slides_locales" CASCADE;
  DROP TABLE "_homepage_v_version_story_statistics" CASCADE;
  DROP TABLE "_homepage_v_version_story_statistics_locales" CASCADE;
  DROP TABLE "_homepage_v_version_story_press" CASCADE;
  DROP TABLE "_homepage_v_version_story_press_locales" CASCADE;
  DROP TABLE "_homepage_v_version_stay_types_items" CASCADE;
  DROP TABLE "_homepage_v_version_stay_types_items_locales" CASCADE;
  DROP TABLE "_homepage_v_version_managed_housing_items" CASCADE;
  DROP TABLE "_homepage_v_version_managed_housing_items_locales" CASCADE;
  DROP TABLE "_homepage_v_version_expectations_items" CASCADE;
  DROP TABLE "_homepage_v_version_expectations_items_locales" CASCADE;
  DROP TABLE "_homepage_v_version_testimonials_items" CASCADE;
  DROP TABLE "_homepage_v_version_testimonials_items_locales" CASCADE;
  DROP TABLE "_homepage_v_version_journeys_items" CASCADE;
  DROP TABLE "_homepage_v_version_journeys_items_locales" CASCADE;
  DROP TABLE "_homepage_v" CASCADE;
  DROP TABLE "_homepage_v_locales" CASCADE;
  DROP TYPE "public"."enum_homepage_stay_types_items_href";
  DROP TYPE "public"."enum_homepage_journeys_items_href";
  DROP TYPE "public"."enum_homepage_status";
  DROP TYPE "public"."enum__homepage_v_version_stay_types_items_href";
  DROP TYPE "public"."enum__homepage_v_version_journeys_items_href";
  DROP TYPE "public"."enum__homepage_v_version_status";
  DROP TYPE "public"."enum__homepage_v_published_locale";`)
}
