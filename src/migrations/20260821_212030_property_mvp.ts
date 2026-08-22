import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "properties" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_properties_v" LIMIT 1) THEN
      RAISE EXCEPTION 'property_mvp requires an empty properties collection; reconcile existing records before applying';
    END IF;
  END $$;
  CREATE TYPE "public"."enum_cities_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cities_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_amenities_category" AS ENUM('featured', 'property', 'room', 'safety');
  CREATE TYPE "public"."enum_amenities_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__amenities_v_version_category" AS ENUM('featured', 'property', 'room', 'safety');
  CREATE TYPE "public"."enum__amenities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__amenities_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_faqs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__faqs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__faqs_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_testimonials_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testimonials_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testimonials_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_properties_blocks_heading_level" AS ENUM('3', '4');
  CREATE TYPE "public"."enum_properties_booking_mode" AS ENUM('booking', 'enquiry');
  CREATE TYPE "public"."enum_properties_booking_provider" AS ENUM('bookmystay', 'synxis');
  CREATE TYPE "public"."enum__properties_v_blocks_heading_level" AS ENUM('3', '4');
  CREATE TYPE "public"."enum__properties_v_version_booking_mode" AS ENUM('booking', 'enquiry');
  CREATE TYPE "public"."enum__properties_v_version_booking_provider" AS ENUM('bookmystay', 'synxis');
  CREATE TABLE "cities" (
    "id" serial PRIMARY KEY NOT NULL,
    "slug" varchar,
    "import_source_system" varchar,
    "import_source_record_id" varchar,
    "import_source_url" varchar,
    "import_source_hash" varchar,
    "import_source_imported_at" timestamp(3) with time zone,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_cities_status" DEFAULT 'draft'
  );

  CREATE TABLE "cities_locales" (
    "name" varchar,
    "hotel_archive_seo_title" varchar,
    "hotel_archive_seo_description" varchar,
    "service_apartment_archive_seo_title" varchar,
    "service_apartment_archive_seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_cities_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_slug" varchar,
    "version_import_source_system" varchar,
    "version_import_source_record_id" varchar,
    "version_import_source_url" varchar,
    "version_import_source_hash" varchar,
    "version_import_source_imported_at" timestamp(3) with time zone,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__cities_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__cities_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_cities_v_locales" (
    "version_name" varchar,
    "version_hotel_archive_seo_title" varchar,
    "version_hotel_archive_seo_description" varchar,
    "version_service_apartment_archive_seo_title" varchar,
    "version_service_apartment_archive_seo_description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "amenities" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar,
    "category" "enum_amenities_category",
    "icon_id" integer,
    "import_source_system" varchar,
    "import_source_record_id" varchar,
    "import_source_url" varchar,
    "import_source_hash" varchar,
    "import_source_imported_at" timestamp(3) with time zone,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_amenities_status" DEFAULT 'draft'
  );

  CREATE TABLE "amenities_locales" (
    "name" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_amenities_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_key" varchar,
    "version_category" "enum__amenities_v_version_category",
    "version_icon_id" integer,
    "version_import_source_system" varchar,
    "version_import_source_record_id" varchar,
    "version_import_source_url" varchar,
    "version_import_source_hash" varchar,
    "version_import_source_imported_at" timestamp(3) with time zone,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__amenities_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__amenities_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_amenities_v_locales" (
    "version_name" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "faqs" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar,
    "import_source_system" varchar,
    "import_source_record_id" varchar,
    "import_source_url" varchar,
    "import_source_hash" varchar,
    "import_source_imported_at" timestamp(3) with time zone,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_faqs_status" DEFAULT 'draft'
  );

  CREATE TABLE "faqs_locales" (
    "question" varchar,
    "answer" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_faqs_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_key" varchar,
    "version_import_source_system" varchar,
    "version_import_source_record_id" varchar,
    "version_import_source_url" varchar,
    "version_import_source_hash" varchar,
    "version_import_source_imported_at" timestamp(3) with time zone,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__faqs_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__faqs_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_faqs_v_locales" (
    "version_question" varchar,
    "version_answer" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "testimonials" (
    "id" serial PRIMARY KEY NOT NULL,
    "rating" numeric,
    "evidence_notes" varchar,
    "key" varchar,
    "import_source_system" varchar,
    "import_source_record_id" varchar,
    "import_source_url" varchar,
    "import_source_hash" varchar,
    "import_source_imported_at" timestamp(3) with time zone,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_testimonials_status" DEFAULT 'draft'
  );

  CREATE TABLE "testimonials_locales" (
    "author" varchar,
    "quote" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_testimonials_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_rating" numeric,
    "version_evidence_notes" varchar,
    "version_key" varchar,
    "version_import_source_system" varchar,
    "version_import_source_record_id" varchar,
    "version_import_source_url" varchar,
    "version_import_source_hash" varchar,
    "version_import_source_imported_at" timestamp(3) with time zone,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__testimonials_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__testimonials_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_testimonials_v_locales" (
    "version_author" varchar,
    "version_quote" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "properties_blocks_heading" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "level" "enum_properties_blocks_heading_level" DEFAULT '3',
    "block_name" varchar
  );

  CREATE TABLE "properties_blocks_heading_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_blocks_paragraph" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "block_name" varchar
  );

  CREATE TABLE "properties_blocks_paragraph_locales" (
    "lead" varchar,
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_blocks_list_items" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "properties_blocks_list_items_locales" (
    "lead" varchar,
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_blocks_list" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "ordered" boolean DEFAULT false,
    "block_name" varchar
  );

  CREATE TABLE "properties_feature_groups" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "properties_feature_groups_locales" (
    "title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_rooms_features" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "properties_rooms_features_locales" (
    "label" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_rooms" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "key" varchar
  );

  CREATE TABLE "properties_rooms_locales" (
    "name" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_floor_plans" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "key" varchar,
    "image_id" integer
  );

  CREATE TABLE "properties_floor_plans_locales" (
    "name" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_nearby_groups_places" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "properties_nearby_groups_places_locales" (
    "name" varchar,
    "distance" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_nearby_groups" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "properties_nearby_groups_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "properties_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "media_id" integer,
    "amenities_id" integer,
    "faqs_id" integer,
    "testimonials_id" integer
  );

  CREATE TABLE "_properties_v_blocks_heading" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "level" "enum__properties_v_blocks_heading_level" DEFAULT '3',
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_properties_v_blocks_heading_locales" (
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_blocks_paragraph" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_properties_v_blocks_paragraph_locales" (
    "lead" varchar,
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_blocks_list_items" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_properties_v_blocks_list_items_locales" (
    "lead" varchar,
    "text" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_blocks_list" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "_path" text NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "ordered" boolean DEFAULT false,
    "_uuid" varchar,
    "block_name" varchar
  );

  CREATE TABLE "_properties_v_version_feature_groups" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_properties_v_version_feature_groups_locales" (
    "title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_version_rooms_features" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_properties_v_version_rooms_features_locales" (
    "label" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_version_rooms" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_properties_v_version_rooms_locales" (
    "name" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_version_floor_plans" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar,
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_properties_v_version_floor_plans_locales" (
    "name" varchar,
    "description" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_version_nearby_groups_places" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_properties_v_version_nearby_groups_places_locales" (
    "name" varchar,
    "distance" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_version_nearby_groups" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_properties_v_version_nearby_groups_locales" (
    "heading" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_properties_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "media_id" integer,
    "amenities_id" integer,
    "faqs_id" integer,
    "testimonials_id" integer
  );

  ALTER TABLE "properties" ADD COLUMN "city_id" integer;
  ALTER TABLE "properties" ADD COLUMN "sort_order" numeric DEFAULT 100;
  ALTER TABLE "properties" ADD COLUMN "listing_image_id" integer;
  ALTER TABLE "properties" ADD COLUMN "coordinates_latitude" numeric;
  ALTER TABLE "properties" ADD COLUMN "coordinates_longitude" numeric;
  ALTER TABLE "properties" ADD COLUMN "map_embed_url" varchar;
  ALTER TABLE "properties" ADD COLUMN "google_reviews_url" varchar;
  ALTER TABLE "properties" ADD COLUMN "booking_mode" "enum_properties_booking_mode";
  ALTER TABLE "properties" ADD COLUMN "booking_provider" "enum_properties_booking_provider";
  ALTER TABLE "properties" ADD COLUMN "booking_provider_property_id" varchar;
  ALTER TABLE "properties" ADD COLUMN "booking_provider_chain_id" varchar;
  ALTER TABLE "properties" ADD COLUMN "seo_image_id" integer;
  ALTER TABLE "properties" ADD COLUMN "import_source_system" varchar;
  ALTER TABLE "properties" ADD COLUMN "import_source_record_id" varchar;
  ALTER TABLE "properties" ADD COLUMN "import_source_url" varchar;
  ALTER TABLE "properties" ADD COLUMN "import_source_hash" varchar;
  ALTER TABLE "properties" ADD COLUMN "import_source_imported_at" timestamp(3) with time zone;
  ALTER TABLE "properties_locales" ADD COLUMN "listing_title" varchar;
  ALTER TABLE "properties_locales" ADD COLUMN "listing_accessible_name" varchar;
  ALTER TABLE "properties_locales" ADD COLUMN "address" varchar;
  ALTER TABLE "properties_locales" ADD COLUMN "seo_title" varchar;
  ALTER TABLE "properties_locales" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_city_id" integer;
  ALTER TABLE "_properties_v" ADD COLUMN "version_sort_order" numeric DEFAULT 100;
  ALTER TABLE "_properties_v" ADD COLUMN "version_listing_image_id" integer;
  ALTER TABLE "_properties_v" ADD COLUMN "version_coordinates_latitude" numeric;
  ALTER TABLE "_properties_v" ADD COLUMN "version_coordinates_longitude" numeric;
  ALTER TABLE "_properties_v" ADD COLUMN "version_map_embed_url" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_google_reviews_url" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_booking_mode" "enum__properties_v_version_booking_mode";
  ALTER TABLE "_properties_v" ADD COLUMN "version_booking_provider" "enum__properties_v_version_booking_provider";
  ALTER TABLE "_properties_v" ADD COLUMN "version_booking_provider_property_id" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_booking_provider_chain_id" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_seo_image_id" integer;
  ALTER TABLE "_properties_v" ADD COLUMN "version_import_source_system" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_import_source_record_id" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_import_source_url" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_import_source_hash" varchar;
  ALTER TABLE "_properties_v" ADD COLUMN "version_import_source_imported_at" timestamp(3) with time zone;
  ALTER TABLE "_properties_v_locales" ADD COLUMN "version_listing_title" varchar;
  ALTER TABLE "_properties_v_locales" ADD COLUMN "version_listing_accessible_name" varchar;
  ALTER TABLE "_properties_v_locales" ADD COLUMN "version_address" varchar;
  ALTER TABLE "_properties_v_locales" ADD COLUMN "version_seo_title" varchar;
  ALTER TABLE "_properties_v_locales" ADD COLUMN "version_seo_description" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "cities_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "amenities_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "faqs_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "testimonials_id" integer;
  ALTER TABLE "cities_locales" ADD CONSTRAINT "cities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cities_v" ADD CONSTRAINT "_cities_v_parent_id_cities_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cities_v_locales" ADD CONSTRAINT "_cities_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "amenities" ADD CONSTRAINT "amenities_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "amenities_locales" ADD CONSTRAINT "amenities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_amenities_v" ADD CONSTRAINT "_amenities_v_parent_id_amenities_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."amenities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v" ADD CONSTRAINT "_amenities_v_version_icon_id_media_id_fk" FOREIGN KEY ("version_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_amenities_v_locales" ADD CONSTRAINT "_amenities_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_amenities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_locales" ADD CONSTRAINT "faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_faqs_v" ADD CONSTRAINT "_faqs_v_parent_id_faqs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faqs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faqs_v_locales" ADD CONSTRAINT "_faqs_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_faqs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials_locales" ADD CONSTRAINT "testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_parent_id_testimonials_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v_locales" ADD CONSTRAINT "_testimonials_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_testimonials_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_blocks_heading" ADD CONSTRAINT "properties_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_blocks_heading_locales" ADD CONSTRAINT "properties_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_blocks_paragraph" ADD CONSTRAINT "properties_blocks_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_blocks_paragraph_locales" ADD CONSTRAINT "properties_blocks_paragraph_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_blocks_paragraph"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_blocks_list_items" ADD CONSTRAINT "properties_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_blocks_list_items_locales" ADD CONSTRAINT "properties_blocks_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_blocks_list" ADD CONSTRAINT "properties_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_feature_groups" ADD CONSTRAINT "properties_feature_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_feature_groups_locales" ADD CONSTRAINT "properties_feature_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_feature_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rooms_features" ADD CONSTRAINT "properties_rooms_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_rooms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rooms_features_locales" ADD CONSTRAINT "properties_rooms_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_rooms_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rooms" ADD CONSTRAINT "properties_rooms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rooms_locales" ADD CONSTRAINT "properties_rooms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_rooms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_floor_plans" ADD CONSTRAINT "properties_floor_plans_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "properties_floor_plans" ADD CONSTRAINT "properties_floor_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_floor_plans_locales" ADD CONSTRAINT "properties_floor_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_floor_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_nearby_groups_places" ADD CONSTRAINT "properties_nearby_groups_places_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_nearby_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_nearby_groups_places_locales" ADD CONSTRAINT "properties_nearby_groups_places_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_nearby_groups_places"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_nearby_groups" ADD CONSTRAINT "properties_nearby_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_nearby_groups_locales" ADD CONSTRAINT "properties_nearby_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_nearby_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rels" ADD CONSTRAINT "properties_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rels" ADD CONSTRAINT "properties_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rels" ADD CONSTRAINT "properties_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rels" ADD CONSTRAINT "properties_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_rels" ADD CONSTRAINT "properties_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_blocks_heading" ADD CONSTRAINT "_properties_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_blocks_heading_locales" ADD CONSTRAINT "_properties_v_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_blocks_paragraph" ADD CONSTRAINT "_properties_v_blocks_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_blocks_paragraph_locales" ADD CONSTRAINT "_properties_v_blocks_paragraph_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_blocks_paragraph"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_blocks_list_items" ADD CONSTRAINT "_properties_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_blocks_list_items_locales" ADD CONSTRAINT "_properties_v_blocks_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_blocks_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_blocks_list" ADD CONSTRAINT "_properties_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_feature_groups" ADD CONSTRAINT "_properties_v_version_feature_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_feature_groups_locales" ADD CONSTRAINT "_properties_v_version_feature_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_feature_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_rooms_features" ADD CONSTRAINT "_properties_v_version_rooms_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_rooms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_rooms_features_locales" ADD CONSTRAINT "_properties_v_version_rooms_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_rooms_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_rooms" ADD CONSTRAINT "_properties_v_version_rooms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_rooms_locales" ADD CONSTRAINT "_properties_v_version_rooms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_rooms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_floor_plans" ADD CONSTRAINT "_properties_v_version_floor_plans_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_properties_v_version_floor_plans" ADD CONSTRAINT "_properties_v_version_floor_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_floor_plans_locales" ADD CONSTRAINT "_properties_v_version_floor_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_floor_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_nearby_groups_places" ADD CONSTRAINT "_properties_v_version_nearby_groups_places_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_nearby_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_nearby_groups_places_locales" ADD CONSTRAINT "_properties_v_version_nearby_groups_places_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_nearby_groups_places"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_nearby_groups" ADD CONSTRAINT "_properties_v_version_nearby_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_nearby_groups_locales" ADD CONSTRAINT "_properties_v_version_nearby_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_nearby_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_rels" ADD CONSTRAINT "_properties_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_rels" ADD CONSTRAINT "_properties_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_rels" ADD CONSTRAINT "_properties_v_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_rels" ADD CONSTRAINT "_properties_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_rels" ADD CONSTRAINT "_properties_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "cities_slug_idx" ON "cities" USING btree ("slug");
  CREATE INDEX "cities_updated_at_idx" ON "cities" USING btree ("updated_at");
  CREATE INDEX "cities_created_at_idx" ON "cities" USING btree ("created_at");
  CREATE INDEX "cities__status_idx" ON "cities" USING btree ("_status");
  CREATE UNIQUE INDEX "cities_locales_locale_parent_id_unique" ON "cities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_cities_v_parent_idx" ON "_cities_v" USING btree ("parent_id");
  CREATE INDEX "_cities_v_version_version_slug_idx" ON "_cities_v" USING btree ("version_slug");
  CREATE INDEX "_cities_v_version_version_updated_at_idx" ON "_cities_v" USING btree ("version_updated_at");
  CREATE INDEX "_cities_v_version_version_created_at_idx" ON "_cities_v" USING btree ("version_created_at");
  CREATE INDEX "_cities_v_version_version__status_idx" ON "_cities_v" USING btree ("version__status");
  CREATE INDEX "_cities_v_created_at_idx" ON "_cities_v" USING btree ("created_at");
  CREATE INDEX "_cities_v_updated_at_idx" ON "_cities_v" USING btree ("updated_at");
  CREATE INDEX "_cities_v_snapshot_idx" ON "_cities_v" USING btree ("snapshot");
  CREATE INDEX "_cities_v_published_locale_idx" ON "_cities_v" USING btree ("published_locale");
  CREATE INDEX "_cities_v_latest_idx" ON "_cities_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_cities_v_locales_locale_parent_id_unique" ON "_cities_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "amenities_key_idx" ON "amenities" USING btree ("key");
  CREATE INDEX "amenities_icon_idx" ON "amenities" USING btree ("icon_id");
  CREATE INDEX "amenities_updated_at_idx" ON "amenities" USING btree ("updated_at");
  CREATE INDEX "amenities_created_at_idx" ON "amenities" USING btree ("created_at");
  CREATE INDEX "amenities__status_idx" ON "amenities" USING btree ("_status");
  CREATE UNIQUE INDEX "amenities_locales_locale_parent_id_unique" ON "amenities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_amenities_v_parent_idx" ON "_amenities_v" USING btree ("parent_id");
  CREATE INDEX "_amenities_v_version_version_key_idx" ON "_amenities_v" USING btree ("version_key");
  CREATE INDEX "_amenities_v_version_version_icon_idx" ON "_amenities_v" USING btree ("version_icon_id");
  CREATE INDEX "_amenities_v_version_version_updated_at_idx" ON "_amenities_v" USING btree ("version_updated_at");
  CREATE INDEX "_amenities_v_version_version_created_at_idx" ON "_amenities_v" USING btree ("version_created_at");
  CREATE INDEX "_amenities_v_version_version__status_idx" ON "_amenities_v" USING btree ("version__status");
  CREATE INDEX "_amenities_v_created_at_idx" ON "_amenities_v" USING btree ("created_at");
  CREATE INDEX "_amenities_v_updated_at_idx" ON "_amenities_v" USING btree ("updated_at");
  CREATE INDEX "_amenities_v_snapshot_idx" ON "_amenities_v" USING btree ("snapshot");
  CREATE INDEX "_amenities_v_published_locale_idx" ON "_amenities_v" USING btree ("published_locale");
  CREATE INDEX "_amenities_v_latest_idx" ON "_amenities_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_amenities_v_locales_locale_parent_id_unique" ON "_amenities_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "faqs_key_idx" ON "faqs" USING btree ("key");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "faqs__status_idx" ON "faqs" USING btree ("_status");
  CREATE UNIQUE INDEX "faqs_locales_locale_parent_id_unique" ON "faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_faqs_v_parent_idx" ON "_faqs_v" USING btree ("parent_id");
  CREATE INDEX "_faqs_v_version_version_key_idx" ON "_faqs_v" USING btree ("version_key");
  CREATE INDEX "_faqs_v_version_version_updated_at_idx" ON "_faqs_v" USING btree ("version_updated_at");
  CREATE INDEX "_faqs_v_version_version_created_at_idx" ON "_faqs_v" USING btree ("version_created_at");
  CREATE INDEX "_faqs_v_version_version__status_idx" ON "_faqs_v" USING btree ("version__status");
  CREATE INDEX "_faqs_v_created_at_idx" ON "_faqs_v" USING btree ("created_at");
  CREATE INDEX "_faqs_v_updated_at_idx" ON "_faqs_v" USING btree ("updated_at");
  CREATE INDEX "_faqs_v_snapshot_idx" ON "_faqs_v" USING btree ("snapshot");
  CREATE INDEX "_faqs_v_published_locale_idx" ON "_faqs_v" USING btree ("published_locale");
  CREATE INDEX "_faqs_v_latest_idx" ON "_faqs_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_faqs_v_locales_locale_parent_id_unique" ON "_faqs_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "testimonials_key_idx" ON "testimonials" USING btree ("key");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "testimonials__status_idx" ON "testimonials" USING btree ("_status");
  CREATE UNIQUE INDEX "testimonials_locales_locale_parent_id_unique" ON "testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_testimonials_v_parent_idx" ON "_testimonials_v" USING btree ("parent_id");
  CREATE INDEX "_testimonials_v_version_version_key_idx" ON "_testimonials_v" USING btree ("version_key");
  CREATE INDEX "_testimonials_v_version_version_updated_at_idx" ON "_testimonials_v" USING btree ("version_updated_at");
  CREATE INDEX "_testimonials_v_version_version_created_at_idx" ON "_testimonials_v" USING btree ("version_created_at");
  CREATE INDEX "_testimonials_v_version_version__status_idx" ON "_testimonials_v" USING btree ("version__status");
  CREATE INDEX "_testimonials_v_created_at_idx" ON "_testimonials_v" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_updated_at_idx" ON "_testimonials_v" USING btree ("updated_at");
  CREATE INDEX "_testimonials_v_snapshot_idx" ON "_testimonials_v" USING btree ("snapshot");
  CREATE INDEX "_testimonials_v_published_locale_idx" ON "_testimonials_v" USING btree ("published_locale");
  CREATE INDEX "_testimonials_v_latest_idx" ON "_testimonials_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_testimonials_v_locales_locale_parent_id_unique" ON "_testimonials_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_blocks_heading_order_idx" ON "properties_blocks_heading" USING btree ("_order");
  CREATE INDEX "properties_blocks_heading_parent_id_idx" ON "properties_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "properties_blocks_heading_path_idx" ON "properties_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "properties_blocks_heading_locales_locale_parent_id_unique" ON "properties_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_blocks_paragraph_order_idx" ON "properties_blocks_paragraph" USING btree ("_order");
  CREATE INDEX "properties_blocks_paragraph_parent_id_idx" ON "properties_blocks_paragraph" USING btree ("_parent_id");
  CREATE INDEX "properties_blocks_paragraph_path_idx" ON "properties_blocks_paragraph" USING btree ("_path");
  CREATE UNIQUE INDEX "properties_blocks_paragraph_locales_locale_parent_id_unique" ON "properties_blocks_paragraph_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_blocks_list_items_order_idx" ON "properties_blocks_list_items" USING btree ("_order");
  CREATE INDEX "properties_blocks_list_items_parent_id_idx" ON "properties_blocks_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "properties_blocks_list_items_locales_locale_parent_id_unique" ON "properties_blocks_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_blocks_list_order_idx" ON "properties_blocks_list" USING btree ("_order");
  CREATE INDEX "properties_blocks_list_parent_id_idx" ON "properties_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "properties_blocks_list_path_idx" ON "properties_blocks_list" USING btree ("_path");
  CREATE INDEX "properties_feature_groups_order_idx" ON "properties_feature_groups" USING btree ("_order");
  CREATE INDEX "properties_feature_groups_parent_id_idx" ON "properties_feature_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "properties_feature_groups_locales_locale_parent_id_unique" ON "properties_feature_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_rooms_features_order_idx" ON "properties_rooms_features" USING btree ("_order");
  CREATE INDEX "properties_rooms_features_parent_id_idx" ON "properties_rooms_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "properties_rooms_features_locales_locale_parent_id_unique" ON "properties_rooms_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_rooms_order_idx" ON "properties_rooms" USING btree ("_order");
  CREATE INDEX "properties_rooms_parent_id_idx" ON "properties_rooms" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "properties_rooms_locales_locale_parent_id_unique" ON "properties_rooms_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_floor_plans_order_idx" ON "properties_floor_plans" USING btree ("_order");
  CREATE INDEX "properties_floor_plans_parent_id_idx" ON "properties_floor_plans" USING btree ("_parent_id");
  CREATE INDEX "properties_floor_plans_image_idx" ON "properties_floor_plans" USING btree ("image_id");
  CREATE UNIQUE INDEX "properties_floor_plans_locales_locale_parent_id_unique" ON "properties_floor_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_nearby_groups_places_order_idx" ON "properties_nearby_groups_places" USING btree ("_order");
  CREATE INDEX "properties_nearby_groups_places_parent_id_idx" ON "properties_nearby_groups_places" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "properties_nearby_groups_places_locales_locale_parent_id_uni" ON "properties_nearby_groups_places_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_nearby_groups_order_idx" ON "properties_nearby_groups" USING btree ("_order");
  CREATE INDEX "properties_nearby_groups_parent_id_idx" ON "properties_nearby_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "properties_nearby_groups_locales_locale_parent_id_unique" ON "properties_nearby_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "properties_rels_order_idx" ON "properties_rels" USING btree ("order");
  CREATE INDEX "properties_rels_parent_idx" ON "properties_rels" USING btree ("parent_id");
  CREATE INDEX "properties_rels_path_idx" ON "properties_rels" USING btree ("path");
  CREATE INDEX "properties_rels_media_id_idx" ON "properties_rels" USING btree ("media_id");
  CREATE INDEX "properties_rels_amenities_id_idx" ON "properties_rels" USING btree ("amenities_id");
  CREATE INDEX "properties_rels_faqs_id_idx" ON "properties_rels" USING btree ("faqs_id");
  CREATE INDEX "properties_rels_testimonials_id_idx" ON "properties_rels" USING btree ("testimonials_id");
  CREATE INDEX "_properties_v_blocks_heading_order_idx" ON "_properties_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_properties_v_blocks_heading_parent_id_idx" ON "_properties_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_properties_v_blocks_heading_path_idx" ON "_properties_v_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "_properties_v_blocks_heading_locales_locale_parent_id_unique" ON "_properties_v_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_blocks_paragraph_order_idx" ON "_properties_v_blocks_paragraph" USING btree ("_order");
  CREATE INDEX "_properties_v_blocks_paragraph_parent_id_idx" ON "_properties_v_blocks_paragraph" USING btree ("_parent_id");
  CREATE INDEX "_properties_v_blocks_paragraph_path_idx" ON "_properties_v_blocks_paragraph" USING btree ("_path");
  CREATE UNIQUE INDEX "_properties_v_blocks_paragraph_locales_locale_parent_id_uniq" ON "_properties_v_blocks_paragraph_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_blocks_list_items_order_idx" ON "_properties_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_properties_v_blocks_list_items_parent_id_idx" ON "_properties_v_blocks_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_properties_v_blocks_list_items_locales_locale_parent_id_uni" ON "_properties_v_blocks_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_blocks_list_order_idx" ON "_properties_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_properties_v_blocks_list_parent_id_idx" ON "_properties_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_properties_v_blocks_list_path_idx" ON "_properties_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_properties_v_version_feature_groups_order_idx" ON "_properties_v_version_feature_groups" USING btree ("_order");
  CREATE INDEX "_properties_v_version_feature_groups_parent_id_idx" ON "_properties_v_version_feature_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_properties_v_version_feature_groups_locales_locale_parent_i" ON "_properties_v_version_feature_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_version_rooms_features_order_idx" ON "_properties_v_version_rooms_features" USING btree ("_order");
  CREATE INDEX "_properties_v_version_rooms_features_parent_id_idx" ON "_properties_v_version_rooms_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_properties_v_version_rooms_features_locales_locale_parent_i" ON "_properties_v_version_rooms_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_version_rooms_order_idx" ON "_properties_v_version_rooms" USING btree ("_order");
  CREATE INDEX "_properties_v_version_rooms_parent_id_idx" ON "_properties_v_version_rooms" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_properties_v_version_rooms_locales_locale_parent_id_unique" ON "_properties_v_version_rooms_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_version_floor_plans_order_idx" ON "_properties_v_version_floor_plans" USING btree ("_order");
  CREATE INDEX "_properties_v_version_floor_plans_parent_id_idx" ON "_properties_v_version_floor_plans" USING btree ("_parent_id");
  CREATE INDEX "_properties_v_version_floor_plans_image_idx" ON "_properties_v_version_floor_plans" USING btree ("image_id");
  CREATE UNIQUE INDEX "_properties_v_version_floor_plans_locales_locale_parent_id_u" ON "_properties_v_version_floor_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_version_nearby_groups_places_order_idx" ON "_properties_v_version_nearby_groups_places" USING btree ("_order");
  CREATE INDEX "_properties_v_version_nearby_groups_places_parent_id_idx" ON "_properties_v_version_nearby_groups_places" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_properties_v_version_nearby_groups_places_locales_locale_pa" ON "_properties_v_version_nearby_groups_places_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_version_nearby_groups_order_idx" ON "_properties_v_version_nearby_groups" USING btree ("_order");
  CREATE INDEX "_properties_v_version_nearby_groups_parent_id_idx" ON "_properties_v_version_nearby_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_properties_v_version_nearby_groups_locales_locale_parent_id" ON "_properties_v_version_nearby_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_rels_order_idx" ON "_properties_v_rels" USING btree ("order");
  CREATE INDEX "_properties_v_rels_parent_idx" ON "_properties_v_rels" USING btree ("parent_id");
  CREATE INDEX "_properties_v_rels_path_idx" ON "_properties_v_rels" USING btree ("path");
  CREATE INDEX "_properties_v_rels_media_id_idx" ON "_properties_v_rels" USING btree ("media_id");
  CREATE INDEX "_properties_v_rels_amenities_id_idx" ON "_properties_v_rels" USING btree ("amenities_id");
  CREATE INDEX "_properties_v_rels_faqs_id_idx" ON "_properties_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_properties_v_rels_testimonials_id_idx" ON "_properties_v_rels" USING btree ("testimonials_id");
  ALTER TABLE "properties" ADD CONSTRAINT "properties_city_id_cities_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "properties" ADD CONSTRAINT "properties_listing_image_id_media_id_fk" FOREIGN KEY ("listing_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "properties" ADD CONSTRAINT "properties_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_properties_v" ADD CONSTRAINT "_properties_v_version_city_id_cities_id_fk" FOREIGN KEY ("version_city_id") REFERENCES "public"."cities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_properties_v" ADD CONSTRAINT "_properties_v_version_listing_image_id_media_id_fk" FOREIGN KEY ("version_listing_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_properties_v" ADD CONSTRAINT "_properties_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cities_fk" FOREIGN KEY ("cities_id") REFERENCES "public"."cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_amenities_fk" FOREIGN KEY ("amenities_id") REFERENCES "public"."amenities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "properties_city_idx" ON "properties" USING btree ("city_id");
  CREATE INDEX "properties_listing_image_idx" ON "properties" USING btree ("listing_image_id");
  CREATE INDEX "properties_seo_seo_image_idx" ON "properties" USING btree ("seo_image_id");
  CREATE INDEX "_properties_v_version_version_city_idx" ON "_properties_v" USING btree ("version_city_id");
  CREATE INDEX "_properties_v_version_version_listing_image_idx" ON "_properties_v" USING btree ("version_listing_image_id");
  CREATE INDEX "_properties_v_version_seo_version_seo_image_idx" ON "_properties_v" USING btree ("version_seo_image_id");
  CREATE INDEX "payload_locked_documents_rels_cities_id_idx" ON "payload_locked_documents_rels" USING btree ("cities_id");
  CREATE INDEX "payload_locked_documents_rels_amenities_id_idx" ON "payload_locked_documents_rels" USING btree ("amenities_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  ALTER TABLE "properties_locales" DROP COLUMN "city";
  ALTER TABLE "_properties_v_locales" DROP COLUMN "version_city";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "users" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "media" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "site_settings" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_site_settings_v" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "cities" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_cities_v" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "amenities" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_amenities_v" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "faqs" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_faqs_v" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "testimonials" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_testimonials_v" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "properties" LIMIT 1)
      OR EXISTS (SELECT 1 FROM "_properties_v" LIMIT 1) THEN
      RAISE EXCEPTION 'CMS MVP batch rollback would discard User authority, Media, Site Settings, Property content, or versions; use a reviewed corrective migration or restore instead';
    END IF;
  END $$;
  ALTER TABLE "cities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "cities_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cities_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_cities_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "amenities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "amenities_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_amenities_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_amenities_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faqs_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faqs_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testimonials_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testimonials_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testimonials_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_blocks_heading_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_blocks_paragraph" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_blocks_paragraph_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_blocks_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_blocks_list_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_feature_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_feature_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_rooms_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_rooms_features_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_rooms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_rooms_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_floor_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_floor_plans_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_nearby_groups_places" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_nearby_groups_places_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_nearby_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_nearby_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "properties_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_blocks_heading" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_blocks_heading_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_blocks_paragraph" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_blocks_paragraph_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_blocks_list_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_blocks_list_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_blocks_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_feature_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_feature_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_rooms_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_rooms_features_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_rooms" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_rooms_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_floor_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_floor_plans_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_nearby_groups_places" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_nearby_groups_places_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_nearby_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_version_nearby_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_properties_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "cities" CASCADE;
  DROP TABLE "cities_locales" CASCADE;
  DROP TABLE "_cities_v" CASCADE;
  DROP TABLE "_cities_v_locales" CASCADE;
  DROP TABLE "amenities" CASCADE;
  DROP TABLE "amenities_locales" CASCADE;
  DROP TABLE "_amenities_v" CASCADE;
  DROP TABLE "_amenities_v_locales" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "faqs_locales" CASCADE;
  DROP TABLE "_faqs_v" CASCADE;
  DROP TABLE "_faqs_v_locales" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "testimonials_locales" CASCADE;
  DROP TABLE "_testimonials_v" CASCADE;
  DROP TABLE "_testimonials_v_locales" CASCADE;
  DROP TABLE "properties_blocks_heading" CASCADE;
  DROP TABLE "properties_blocks_heading_locales" CASCADE;
  DROP TABLE "properties_blocks_paragraph" CASCADE;
  DROP TABLE "properties_blocks_paragraph_locales" CASCADE;
  DROP TABLE "properties_blocks_list_items" CASCADE;
  DROP TABLE "properties_blocks_list_items_locales" CASCADE;
  DROP TABLE "properties_blocks_list" CASCADE;
  DROP TABLE "properties_feature_groups" CASCADE;
  DROP TABLE "properties_feature_groups_locales" CASCADE;
  DROP TABLE "properties_rooms_features" CASCADE;
  DROP TABLE "properties_rooms_features_locales" CASCADE;
  DROP TABLE "properties_rooms" CASCADE;
  DROP TABLE "properties_rooms_locales" CASCADE;
  DROP TABLE "properties_floor_plans" CASCADE;
  DROP TABLE "properties_floor_plans_locales" CASCADE;
  DROP TABLE "properties_nearby_groups_places" CASCADE;
  DROP TABLE "properties_nearby_groups_places_locales" CASCADE;
  DROP TABLE "properties_nearby_groups" CASCADE;
  DROP TABLE "properties_nearby_groups_locales" CASCADE;
  DROP TABLE "properties_rels" CASCADE;
  DROP TABLE "_properties_v_blocks_heading" CASCADE;
  DROP TABLE "_properties_v_blocks_heading_locales" CASCADE;
  DROP TABLE "_properties_v_blocks_paragraph" CASCADE;
  DROP TABLE "_properties_v_blocks_paragraph_locales" CASCADE;
  DROP TABLE "_properties_v_blocks_list_items" CASCADE;
  DROP TABLE "_properties_v_blocks_list_items_locales" CASCADE;
  DROP TABLE "_properties_v_blocks_list" CASCADE;
  DROP TABLE "_properties_v_version_feature_groups" CASCADE;
  DROP TABLE "_properties_v_version_feature_groups_locales" CASCADE;
  DROP TABLE "_properties_v_version_rooms_features" CASCADE;
  DROP TABLE "_properties_v_version_rooms_features_locales" CASCADE;
  DROP TABLE "_properties_v_version_rooms" CASCADE;
  DROP TABLE "_properties_v_version_rooms_locales" CASCADE;
  DROP TABLE "_properties_v_version_floor_plans" CASCADE;
  DROP TABLE "_properties_v_version_floor_plans_locales" CASCADE;
  DROP TABLE "_properties_v_version_nearby_groups_places" CASCADE;
  DROP TABLE "_properties_v_version_nearby_groups_places_locales" CASCADE;
  DROP TABLE "_properties_v_version_nearby_groups" CASCADE;
  DROP TABLE "_properties_v_version_nearby_groups_locales" CASCADE;
  DROP TABLE "_properties_v_rels" CASCADE;
  ALTER TABLE "properties" DROP CONSTRAINT IF EXISTS "properties_city_id_cities_id_fk";

  ALTER TABLE "properties" DROP CONSTRAINT IF EXISTS "properties_listing_image_id_media_id_fk";

  ALTER TABLE "properties" DROP CONSTRAINT IF EXISTS "properties_seo_image_id_media_id_fk";

  ALTER TABLE "_properties_v" DROP CONSTRAINT IF EXISTS "_properties_v_version_city_id_cities_id_fk";

  ALTER TABLE "_properties_v" DROP CONSTRAINT IF EXISTS "_properties_v_version_listing_image_id_media_id_fk";

  ALTER TABLE "_properties_v" DROP CONSTRAINT IF EXISTS "_properties_v_version_seo_image_id_media_id_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_cities_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_amenities_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_faqs_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_testimonials_fk";

  DROP INDEX "properties_city_idx";
  DROP INDEX "properties_listing_image_idx";
  DROP INDEX "properties_seo_seo_image_idx";
  DROP INDEX "_properties_v_version_version_city_idx";
  DROP INDEX "_properties_v_version_version_listing_image_idx";
  DROP INDEX "_properties_v_version_seo_version_seo_image_idx";
  DROP INDEX "payload_locked_documents_rels_cities_id_idx";
  DROP INDEX "payload_locked_documents_rels_amenities_id_idx";
  DROP INDEX "payload_locked_documents_rels_faqs_id_idx";
  DROP INDEX "payload_locked_documents_rels_testimonials_id_idx";
  ALTER TABLE "properties_locales" ADD COLUMN "city" varchar;
  ALTER TABLE "_properties_v_locales" ADD COLUMN "version_city" varchar;
  ALTER TABLE "properties" DROP COLUMN "city_id";
  ALTER TABLE "properties" DROP COLUMN "sort_order";
  ALTER TABLE "properties" DROP COLUMN "listing_image_id";
  ALTER TABLE "properties" DROP COLUMN "coordinates_latitude";
  ALTER TABLE "properties" DROP COLUMN "coordinates_longitude";
  ALTER TABLE "properties" DROP COLUMN "map_embed_url";
  ALTER TABLE "properties" DROP COLUMN "google_reviews_url";
  ALTER TABLE "properties" DROP COLUMN "booking_mode";
  ALTER TABLE "properties" DROP COLUMN "booking_provider";
  ALTER TABLE "properties" DROP COLUMN "booking_provider_property_id";
  ALTER TABLE "properties" DROP COLUMN "booking_provider_chain_id";
  ALTER TABLE "properties" DROP COLUMN "seo_image_id";
  ALTER TABLE "properties" DROP COLUMN "import_source_system";
  ALTER TABLE "properties" DROP COLUMN "import_source_record_id";
  ALTER TABLE "properties" DROP COLUMN "import_source_url";
  ALTER TABLE "properties" DROP COLUMN "import_source_hash";
  ALTER TABLE "properties" DROP COLUMN "import_source_imported_at";
  ALTER TABLE "properties_locales" DROP COLUMN "listing_title";
  ALTER TABLE "properties_locales" DROP COLUMN "listing_accessible_name";
  ALTER TABLE "properties_locales" DROP COLUMN "address";
  ALTER TABLE "properties_locales" DROP COLUMN "seo_title";
  ALTER TABLE "properties_locales" DROP COLUMN "seo_description";
  ALTER TABLE "_properties_v" DROP COLUMN "version_city_id";
  ALTER TABLE "_properties_v" DROP COLUMN "version_sort_order";
  ALTER TABLE "_properties_v" DROP COLUMN "version_listing_image_id";
  ALTER TABLE "_properties_v" DROP COLUMN "version_coordinates_latitude";
  ALTER TABLE "_properties_v" DROP COLUMN "version_coordinates_longitude";
  ALTER TABLE "_properties_v" DROP COLUMN "version_map_embed_url";
  ALTER TABLE "_properties_v" DROP COLUMN "version_google_reviews_url";
  ALTER TABLE "_properties_v" DROP COLUMN "version_booking_mode";
  ALTER TABLE "_properties_v" DROP COLUMN "version_booking_provider";
  ALTER TABLE "_properties_v" DROP COLUMN "version_booking_provider_property_id";
  ALTER TABLE "_properties_v" DROP COLUMN "version_booking_provider_chain_id";
  ALTER TABLE "_properties_v" DROP COLUMN "version_seo_image_id";
  ALTER TABLE "_properties_v" DROP COLUMN "version_import_source_system";
  ALTER TABLE "_properties_v" DROP COLUMN "version_import_source_record_id";
  ALTER TABLE "_properties_v" DROP COLUMN "version_import_source_url";
  ALTER TABLE "_properties_v" DROP COLUMN "version_import_source_hash";
  ALTER TABLE "_properties_v" DROP COLUMN "version_import_source_imported_at";
  ALTER TABLE "_properties_v_locales" DROP COLUMN "version_listing_title";
  ALTER TABLE "_properties_v_locales" DROP COLUMN "version_listing_accessible_name";
  ALTER TABLE "_properties_v_locales" DROP COLUMN "version_address";
  ALTER TABLE "_properties_v_locales" DROP COLUMN "version_seo_title";
  ALTER TABLE "_properties_v_locales" DROP COLUMN "version_seo_description";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "cities_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "amenities_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "faqs_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "testimonials_id";
  DROP TYPE "public"."enum_cities_status";
  DROP TYPE "public"."enum__cities_v_version_status";
  DROP TYPE "public"."enum__cities_v_published_locale";
  DROP TYPE "public"."enum_amenities_category";
  DROP TYPE "public"."enum_amenities_status";
  DROP TYPE "public"."enum__amenities_v_version_category";
  DROP TYPE "public"."enum__amenities_v_version_status";
  DROP TYPE "public"."enum__amenities_v_published_locale";
  DROP TYPE "public"."enum_faqs_status";
  DROP TYPE "public"."enum__faqs_v_version_status";
  DROP TYPE "public"."enum__faqs_v_published_locale";
  DROP TYPE "public"."enum_testimonials_status";
  DROP TYPE "public"."enum__testimonials_v_version_status";
  DROP TYPE "public"."enum__testimonials_v_published_locale";
  DROP TYPE "public"."enum_properties_blocks_heading_level";
  DROP TYPE "public"."enum_properties_booking_mode";
  DROP TYPE "public"."enum_properties_booking_provider";
  DROP TYPE "public"."enum__properties_v_blocks_heading_level";
  DROP TYPE "public"."enum__properties_v_version_booking_mode";
  DROP TYPE "public"."enum__properties_v_version_booking_provider";`)
}
