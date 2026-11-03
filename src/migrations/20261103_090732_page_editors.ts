import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pc0_a1_venue_key" AS ENUM('air-oasis-banquet', 'klj-oasis-banquet', 'klj-lawns', 'mayfield-oasis-banquet');
  CREATE TYPE "public"."enum_pc0_a1_image_key" AS ENUM('banquet-card');
  CREATE TYPE "public"."enum_pc0_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc0_a1_v_venue_key" AS ENUM('air-oasis-banquet', 'klj-oasis-banquet', 'klj-lawns', 'mayfield-oasis-banquet');
  CREATE TYPE "public"."enum__pc0_a1_v_image_key" AS ENUM('banquet-card');
  CREATE TYPE "public"."enum__pc0_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc0_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc1_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc1_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc1_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc2_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc2_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc2_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc3_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc3_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc3_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc4_a0_venue_key" AS ENUM('air-oasis-banquet', 'air-aura-meeting-room', 'air-sky-pavilion', 'mayfield-oasis-banquet', 'klj-oasis-banquet', 'klj-lawns', 'sunder-nagar-meeting-room', 'parklane-meeting-hall', 'cyber-city-2-conference-hall', 'jewels-meeting-room', 'hays-oasis-banquet', 'sage-oasis-banquet');
  CREATE TYPE "public"."enum_pc4_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc4_a0_v_venue_key" AS ENUM('air-oasis-banquet', 'air-aura-meeting-room', 'air-sky-pavilion', 'mayfield-oasis-banquet', 'klj-oasis-banquet', 'klj-lawns', 'sunder-nagar-meeting-room', 'parklane-meeting-hall', 'cyber-city-2-conference-hall', 'jewels-meeting-room', 'hays-oasis-banquet', 'sage-oasis-banquet');
  CREATE TYPE "public"."enum__pc4_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc4_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc5_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc5_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc5_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc6_a5_reference" AS ENUM('gurugram', 'delhi', 'noida', 'manesar', 'pune', 'mumbai', 'ahmedabad', 'chennai', 'other');
  CREATE TYPE "public"."enum_pc6_a6_reference" AS ENUM('six-to-twelve-months', 'one-to-two-years', 'two-plus-years', 'undecided');
  CREATE TYPE "public"."enum_pc6_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc6_a5_v_reference" AS ENUM('gurugram', 'delhi', 'noida', 'manesar', 'pune', 'mumbai', 'ahmedabad', 'chennai', 'other');
  CREATE TYPE "public"."enum__pc6_a6_v_reference" AS ENUM('six-to-twelve-months', 'one-to-two-years', 'two-plus-years', 'undecided');
  CREATE TYPE "public"."enum__pc6_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc6_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc7_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc7_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc7_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc8_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc8_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc8_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc9_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc9_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc9_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc10_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc10_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc10_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc11_a1_venue_key" AS ENUM('air-aura-meeting-room', 'air-cafe-breeze', 'air-sky-pavilion', 'klj-lawns', 'klj-asagao', 'mayfield-cafe-breeze', 'mayfield-oasis-banquet', 'cyber-city-2-conference-hall');
  CREATE TYPE "public"."enum_pc11_a1_image_key" AS ENUM('location-card');
  CREATE TYPE "public"."enum_pc11_a0_featured_card_venue_key" AS ENUM('air-oasis-banquet', 'klj-oasis-banquet', 'parklane-meeting-hall');
  CREATE TYPE "public"."enum_pc11_a0_featured_card_image_key" AS ENUM('location-card');
  CREATE TYPE "public"."enum_pc11_a3_venue_key" AS ENUM('sunder-nagar-meeting-room');
  CREATE TYPE "public"."enum_pc11_a3_image_key" AS ENUM('location-card');
  CREATE TYPE "public"."enum_pc11_a4_featured_card_venue_key" AS ENUM('jewels-meeting-room');
  CREATE TYPE "public"."enum_pc11_a4_featured_card_image_key" AS ENUM('location-card');
  CREATE TYPE "public"."enum_pc11_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc11_a1_v_venue_key" AS ENUM('air-aura-meeting-room', 'air-cafe-breeze', 'air-sky-pavilion', 'klj-lawns', 'klj-asagao', 'mayfield-cafe-breeze', 'mayfield-oasis-banquet', 'cyber-city-2-conference-hall');
  CREATE TYPE "public"."enum__pc11_a1_v_image_key" AS ENUM('location-card');
  CREATE TYPE "public"."enum__pc11_a0_v_featured_card_venue_key" AS ENUM('air-oasis-banquet', 'klj-oasis-banquet', 'parklane-meeting-hall');
  CREATE TYPE "public"."enum__pc11_a0_v_featured_card_image_key" AS ENUM('location-card');
  CREATE TYPE "public"."enum__pc11_a3_v_venue_key" AS ENUM('sunder-nagar-meeting-room');
  CREATE TYPE "public"."enum__pc11_a3_v_image_key" AS ENUM('location-card');
  CREATE TYPE "public"."enum__pc11_a4_v_featured_card_venue_key" AS ENUM('jewels-meeting-room');
  CREATE TYPE "public"."enum__pc11_a4_v_featured_card_image_key" AS ENUM('location-card');
  CREATE TYPE "public"."enum__pc11_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc11_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc12_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc12_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc12_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc13_a2_icon" AS ENUM('hotel', 'apartments', 'housing', 'hospitality');
  CREATE TYPE "public"."enum_pc13_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc13_a2_v_icon" AS ENUM('hotel', 'apartments', 'housing', 'hospitality');
  CREATE TYPE "public"."enum__pc13_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc13_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc14_hero_venue_key" AS ENUM('klj-asagao');
  CREATE TYPE "public"."enum_pc14_hero_image_key" AS ENUM('hero');
  CREATE TYPE "public"."enum_pc14_features_experience_image_key" AS ENUM('hero');
  CREATE TYPE "public"."enum_pc14_features_menu_image_key" AS ENUM('menu');
  CREATE TYPE "public"."enum_pc14_features_atmosphere_image_key" AS ENUM('atmosphere');
  CREATE TYPE "public"."enum_pc14_location_image_key" AS ENUM('atmosphere');
  CREATE TYPE "public"."enum_pc14_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc14_v_version_hero_venue_key" AS ENUM('klj-asagao');
  CREATE TYPE "public"."enum__pc14_v_version_hero_image_key" AS ENUM('hero');
  CREATE TYPE "public"."enum__pc14_v_version_features_experience_image_key" AS ENUM('hero');
  CREATE TYPE "public"."enum__pc14_v_version_features_menu_image_key" AS ENUM('menu');
  CREATE TYPE "public"."enum__pc14_v_version_features_atmosphere_image_key" AS ENUM('atmosphere');
  CREATE TYPE "public"."enum__pc14_v_version_location_image_key" AS ENUM('atmosphere');
  CREATE TYPE "public"."enum__pc14_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc14_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc15_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc15_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc15_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc16_a1_icon" AS ENUM('portfolio', 'location', 'experience', 'operations', 'reputation');
  CREATE TYPE "public"."enum_pc16_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc16_a1_v_icon" AS ENUM('portfolio', 'location', 'experience', 'operations', 'reputation');
  CREATE TYPE "public"."enum__pc16_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc16_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc17_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc17_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc17_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc18_a1_venue_key" AS ENUM('air-cafe-breeze', 'klj-asagao', 'klj-cafe-breeze', 'mayfield-cafe-breeze', 'jewels-atrium-restaurant');
  CREATE TYPE "public"."enum_pc18_a1_image_key" AS ENUM('food-card');
  CREATE TYPE "public"."enum_pc18_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc18_a1_v_venue_key" AS ENUM('air-cafe-breeze', 'klj-asagao', 'klj-cafe-breeze', 'mayfield-cafe-breeze', 'jewels-atrium-restaurant');
  CREATE TYPE "public"."enum__pc18_a1_v_image_key" AS ENUM('food-card');
  CREATE TYPE "public"."enum__pc18_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc18_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc19_a1_venue_key" AS ENUM('air-aura-meeting-room', 'air-sky-pavilion', 'parklane-meeting-hall', 'cyber-city-2-conference-hall', 'jewels-meeting-room', 'sunder-nagar-meeting-room');
  CREATE TYPE "public"."enum_pc19_a1_image_key" AS ENUM('meeting-card');
  CREATE TYPE "public"."enum_pc19_a0_reference" AS ENUM('gurugram', 'pune', 'delhi');
  CREATE TYPE "public"."enum_pc19_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc19_a1_v_venue_key" AS ENUM('air-aura-meeting-room', 'air-sky-pavilion', 'parklane-meeting-hall', 'cyber-city-2-conference-hall', 'jewels-meeting-room', 'sunder-nagar-meeting-room');
  CREATE TYPE "public"."enum__pc19_a1_v_image_key" AS ENUM('meeting-card');
  CREATE TYPE "public"."enum__pc19_a0_v_reference" AS ENUM('gurugram', 'pune', 'delhi');
  CREATE TYPE "public"."enum__pc19_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc19_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc20_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc20_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc20_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc21_a0_venue_key" AS ENUM('air-cafe-breeze', 'mayfield-cafe-breeze', 'klj-cafe-breeze');
  CREATE TYPE "public"."enum_pc21_a0_image_key" AS ENUM('detail-card');
  CREATE TYPE "public"."enum_pc21_a4_venue_key" AS ENUM('air-cafe-breeze', 'hays-cafe-breeze', 'klj-cafe-breeze', 'sohna-cafe-breeze', 'mayfield-cafe-breeze', 'fontana-cafe-breeze', 'jewels-atrium-restaurant');
  CREATE TYPE "public"."enum_pc21_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc21_a0_v_venue_key" AS ENUM('air-cafe-breeze', 'mayfield-cafe-breeze', 'klj-cafe-breeze');
  CREATE TYPE "public"."enum__pc21_a0_v_image_key" AS ENUM('detail-card');
  CREATE TYPE "public"."enum__pc21_a4_v_venue_key" AS ENUM('air-cafe-breeze', 'hays-cafe-breeze', 'klj-cafe-breeze', 'sohna-cafe-breeze', 'mayfield-cafe-breeze', 'fontana-cafe-breeze', 'jewels-atrium-restaurant');
  CREATE TYPE "public"."enum__pc21_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc21_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc22_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc22_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc22_v_published_locale" AS ENUM('en', 'ja');
  CREATE TYPE "public"."enum_pc23_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc23_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pc23_v_published_locale" AS ENUM('en', 'ja');
  CREATE TABLE "pc0_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc0_a0_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc0_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc0_a2_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc0_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"venue_key" "enum_pc0_a1_venue_key",
  	"image_key" "enum_pc0_a1_image_key",
  	"link_href" varchar
  );
  
  CREATE TABLE "pc0_a1_locales" (
  	"eyebrow" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc0" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"contact_phone" varchar,
  	"contact_href" varchar,
  	"_status" "enum_pc0_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc0_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"introduction_title" varchar,
  	"introduction_section_title" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_copy" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc0_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc0_a0_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc0_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc0_a2_v_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc0_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"venue_key" "enum__pc0_a1_v_venue_key",
  	"image_key" "enum__pc0_a1_v_image_key",
  	"link_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc0_a1_v_locales" (
  	"eyebrow" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc0_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_contact_phone" varchar,
  	"version_contact_href" varchar,
  	"version__status" "enum__pc0_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc0_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc0_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_introduction_title" varchar,
  	"version_introduction_section_title" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_copy" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"version_contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc1_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pc1_a0_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc1_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric
  );
  
  CREATE TABLE "pc1_a1_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc1_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"emphasis" boolean DEFAULT false
  );
  
  CREATE TABLE "pc1_a2_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc1_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc1_a3_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc1_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer
  );
  
  CREATE TABLE "pc1_a4_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc1_a5" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"icon_id" integer
  );
  
  CREATE TABLE "pc1_a5_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc1_a7" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc1_a7_locales" (
  	"answer" varchar,
  	"question" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc1_a6" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc1_a6_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc1" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"introduction_image_id" integer,
  	"stay_overview_business_image_id" integer,
  	"stay_overview_apartments_image_id" integer,
  	"_status" "enum_pc1_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc1_locales" (
  	"hero_pause_slideshow" varchar,
  	"hero_play_slideshow" varchar,
  	"introduction_search_aria_label" varchar,
  	"introduction_search_location_label" varchar,
  	"introduction_search_all_locations" varchar,
  	"introduction_search_stay_length_label" varchar,
  	"introduction_search_all_stay_lengths" varchar,
  	"introduction_search_stay_length_labels_1_day" varchar,
  	"introduction_search_stay_length_labels_one_month" varchar,
  	"introduction_search_stay_length_labels_one_month_2" varchar,
  	"introduction_search_stay_length_labels_10_days" varchar,
  	"introduction_search_stay_length_labels_2_3_days" varchar,
  	"introduction_search_stay_length_labels_4_5_days" varchar,
  	"introduction_search_submit" varchar,
  	"introduction_search_check_in_label" varchar,
  	"introduction_search_check_out_label" varchar,
  	"introduction_about_image_alt" varchar,
  	"introduction_title" varchar,
  	"introduction_description" varchar,
  	"introduction_more_about_us" varchar,
  	"introduction_statistics_aria_label" varchar,
  	"introduction_value_suffix" varchar,
  	"stay_overview_business_image_alt" varchar,
  	"stay_overview_business_overline" varchar,
  	"stay_overview_business_title" varchar,
  	"stay_overview_business_introduction" varchar,
  	"stay_overview_business_experience" varchar,
  	"stay_overview_business_closing" varchar,
  	"stay_overview_business_link_label" varchar,
  	"stay_overview_apartments_image_alt" varchar,
  	"stay_overview_apartments_title" varchar,
  	"stay_overview_apartments_link_label" varchar,
  	"stay_features_overline" varchar,
  	"stay_features_title" varchar,
  	"properties_carousel_label" varchar,
  	"properties_view_more" varchar,
  	"properties_pause_carousel" varchar,
  	"properties_play_carousel" varchar,
  	"properties_hotels_description" varchar,
  	"properties_hotels_overline" varchar,
  	"properties_hotels_title" varchar,
  	"properties_hotels_previous" varchar,
  	"properties_hotels_next" varchar,
  	"properties_apartments_description" varchar,
  	"properties_apartments_overline" varchar,
  	"properties_apartments_title" varchar,
  	"properties_apartments_previous" varchar,
  	"properties_apartments_next" varchar,
  	"hospitality_services_overline" varchar,
  	"hospitality_services_title" varchar,
  	"hospitality_services_description" varchar,
  	"hospitality_services_view_more" varchar,
  	"faqs_overline" varchar,
  	"faqs_title" varchar,
  	"faqs_view_more" varchar,
  	"blog_overline" varchar,
  	"blog_title" varchar,
  	"blog_aria_label" varchar,
  	"blog_read_more" varchar,
  	"blog_view_more" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_description" varchar,
  	"contact_image_alt" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc1_a0_v_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc1_a1_v_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"emphasis" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc1_a2_v_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc1_a3_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc1_a4_v_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_a5_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc1_a5_v_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_a7_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc1_a7_v_locales" (
  	"answer" varchar,
  	"question" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_a6_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc1_a6_v_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc1_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_introduction_image_id" integer,
  	"version_stay_overview_business_image_id" integer,
  	"version_stay_overview_apartments_image_id" integer,
  	"version__status" "enum__pc1_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc1_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc1_v_locales" (
  	"version_hero_pause_slideshow" varchar,
  	"version_hero_play_slideshow" varchar,
  	"version_introduction_search_aria_label" varchar,
  	"version_introduction_search_location_label" varchar,
  	"version_introduction_search_all_locations" varchar,
  	"version_introduction_search_stay_length_label" varchar,
  	"version_introduction_search_all_stay_lengths" varchar,
  	"version_introduction_search_stay_length_labels_1_day" varchar,
  	"version_introduction_search_stay_length_labels_one_month" varchar,
  	"version_introduction_search_stay_length_labels_one_month_2" varchar,
  	"version_introduction_search_stay_length_labels_10_days" varchar,
  	"version_introduction_search_stay_length_labels_2_3_days" varchar,
  	"version_introduction_search_stay_length_labels_4_5_days" varchar,
  	"version_introduction_search_submit" varchar,
  	"version_introduction_search_check_in_label" varchar,
  	"version_introduction_search_check_out_label" varchar,
  	"version_introduction_about_image_alt" varchar,
  	"version_introduction_title" varchar,
  	"version_introduction_description" varchar,
  	"version_introduction_more_about_us" varchar,
  	"version_introduction_statistics_aria_label" varchar,
  	"version_introduction_value_suffix" varchar,
  	"version_stay_overview_business_image_alt" varchar,
  	"version_stay_overview_business_overline" varchar,
  	"version_stay_overview_business_title" varchar,
  	"version_stay_overview_business_introduction" varchar,
  	"version_stay_overview_business_experience" varchar,
  	"version_stay_overview_business_closing" varchar,
  	"version_stay_overview_business_link_label" varchar,
  	"version_stay_overview_apartments_image_alt" varchar,
  	"version_stay_overview_apartments_title" varchar,
  	"version_stay_overview_apartments_link_label" varchar,
  	"version_stay_features_overline" varchar,
  	"version_stay_features_title" varchar,
  	"version_properties_carousel_label" varchar,
  	"version_properties_view_more" varchar,
  	"version_properties_pause_carousel" varchar,
  	"version_properties_play_carousel" varchar,
  	"version_properties_hotels_description" varchar,
  	"version_properties_hotels_overline" varchar,
  	"version_properties_hotels_title" varchar,
  	"version_properties_hotels_previous" varchar,
  	"version_properties_hotels_next" varchar,
  	"version_properties_apartments_description" varchar,
  	"version_properties_apartments_overline" varchar,
  	"version_properties_apartments_title" varchar,
  	"version_properties_apartments_previous" varchar,
  	"version_properties_apartments_next" varchar,
  	"version_hospitality_services_overline" varchar,
  	"version_hospitality_services_title" varchar,
  	"version_hospitality_services_description" varchar,
  	"version_hospitality_services_view_more" varchar,
  	"version_faqs_overline" varchar,
  	"version_faqs_title" varchar,
  	"version_faqs_view_more" varchar,
  	"version_blog_overline" varchar,
  	"version_blog_title" varchar,
  	"version_blog_aria_label" varchar,
  	"version_blog_read_more" varchar,
  	"version_blog_view_more" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_description" varchar,
  	"version_contact_image_alt" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc2" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_pc2_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc2_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"title" varchar,
  	"redesign_search_aria_label" varchar,
  	"redesign_search_location_label" varchar,
  	"redesign_search_all_locations" varchar,
  	"redesign_search_stay_length_label" varchar,
  	"redesign_search_all_stay_lengths" varchar,
  	"redesign_search_submit" varchar,
  	"redesign_filter_aria_label" varchar,
  	"redesign_all_stays" varchar,
  	"redesign_hotels" varchar,
  	"redesign_service_apartments" varchar,
  	"redesign_result_count_suffix" varchar,
  	"redesign_hotel_label" varchar,
  	"redesign_service_apartment_label" varchar,
  	"redesign_view_property" varchar,
  	"redesign_empty_title" varchar,
  	"redesign_clear_filters" varchar,
  	"no_results_title" varchar,
  	"no_results_description" varchar,
  	"no_results_view_all" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc2_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__pc2_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc2_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc2_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_title" varchar,
  	"version_redesign_search_aria_label" varchar,
  	"version_redesign_search_location_label" varchar,
  	"version_redesign_search_all_locations" varchar,
  	"version_redesign_search_stay_length_label" varchar,
  	"version_redesign_search_all_stay_lengths" varchar,
  	"version_redesign_search_submit" varchar,
  	"version_redesign_filter_aria_label" varchar,
  	"version_redesign_all_stays" varchar,
  	"version_redesign_hotels" varchar,
  	"version_redesign_service_apartments" varchar,
  	"version_redesign_result_count_suffix" varchar,
  	"version_redesign_hotel_label" varchar,
  	"version_redesign_service_apartment_label" varchar,
  	"version_redesign_view_property" varchar,
  	"version_redesign_empty_title" varchar,
  	"version_redesign_clear_filters" varchar,
  	"version_no_results_title" varchar,
  	"version_no_results_description" varchar,
  	"version_no_results_view_all" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc3" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"_status" "enum_pc3_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc3_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc3_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version__status" "enum__pc3_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc3_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc3_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc4_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"area" numeric,
  	"boardroom" numeric,
  	"classroom" numeric,
  	"cluster" numeric,
  	"floating" numeric,
  	"spacer_after" boolean DEFAULT false,
  	"theatre" numeric,
  	"u_shape" numeric,
  	"venue_key" "enum_pc4_a0_venue_key"
  );
  
  CREATE TABLE "pc4_a0_locales" (
  	"location" varchar,
  	"venue" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc4" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_pc4_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc4_locales" (
  	"title" varchar,
  	"caption" varchar,
  	"hotel_venue_label" varchar,
  	"columns_area" varchar,
  	"columns_cluster" varchar,
  	"columns_theatre" varchar,
  	"columns_classroom" varchar,
  	"columns_boardroom" varchar,
  	"columns_u_shape" varchar,
  	"columns_floating" varchar,
  	"redesign_title" varchar,
  	"redesign_hotel_venue_label" varchar,
  	"redesign_area" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc4_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"area" numeric,
  	"boardroom" numeric,
  	"classroom" numeric,
  	"cluster" numeric,
  	"floating" numeric,
  	"spacer_after" boolean DEFAULT false,
  	"theatre" numeric,
  	"u_shape" numeric,
  	"venue_key" "enum__pc4_a0_v_venue_key",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc4_a0_v_locales" (
  	"location" varchar,
  	"venue" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc4_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__pc4_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc4_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc4_v_locales" (
  	"version_title" varchar,
  	"version_caption" varchar,
  	"version_hotel_venue_label" varchar,
  	"version_columns_area" varchar,
  	"version_columns_cluster" varchar,
  	"version_columns_theatre" varchar,
  	"version_columns_classroom" varchar,
  	"version_columns_boardroom" varchar,
  	"version_columns_u_shape" varchar,
  	"version_columns_floating" varchar,
  	"version_redesign_title" varchar,
  	"version_redesign_hotel_venue_label" varchar,
  	"version_redesign_area" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc5_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"contact_name" varchar,
  	"phone" varchar
  );
  
  CREATE TABLE "pc5_a0_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc5_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "pc5_a1_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc5_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"phone" varchar
  );
  
  CREATE TABLE "pc5_a2_locales" (
  	"phone_display" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc5_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "pc5_a3_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc5_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc5_a4_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc5" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_phone" varchar,
  	"hero_email" varchar,
  	"directories_hotels_phone" varchar,
  	"office_image_id" integer,
  	"office_brand_name" varchar,
  	"office_email" varchar,
  	"office_phone" varchar,
  	"shared_images_background_id" integer,
  	"shared_images_courtyard_id" integer,
  	"_status" "enum_pc5_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc5_locales" (
  	"metadata_title" varchar,
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"hero_phone_display" varchar,
  	"directories_service_apartments_title" varchar,
  	"directories_service_apartments_subtitle" varchar,
  	"directories_hotels_title" varchar,
  	"directories_hotels_subtitle" varchar,
  	"directories_hotels_note_label" varchar,
  	"directories_hotels_phone_display" varchar,
  	"directories_events_title" varchar,
  	"directories_events_subtitle" varchar,
  	"directories_events_note_label" varchar,
  	"office_aria_label" varchar,
  	"office_image_alt" varchar,
  	"office_phone_display" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_description" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc5_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"contact_name" varchar,
  	"phone" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc5_a0_v_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc5_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc5_a1_v_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc5_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"phone" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc5_a2_v_locales" (
  	"phone_display" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc5_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc5_a3_v_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc5_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc5_a4_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc5_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_phone" varchar,
  	"version_hero_email" varchar,
  	"version_directories_hotels_phone" varchar,
  	"version_office_image_id" integer,
  	"version_office_brand_name" varchar,
  	"version_office_email" varchar,
  	"version_office_phone" varchar,
  	"version_shared_images_background_id" integer,
  	"version_shared_images_courtyard_id" integer,
  	"version__status" "enum__pc5_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc5_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc5_v_locales" (
  	"version_metadata_title" varchar,
  	"version_hero_title" varchar,
  	"version_hero_description" varchar,
  	"version_hero_phone_display" varchar,
  	"version_directories_service_apartments_title" varchar,
  	"version_directories_service_apartments_subtitle" varchar,
  	"version_directories_hotels_title" varchar,
  	"version_directories_hotels_subtitle" varchar,
  	"version_directories_hotels_note_label" varchar,
  	"version_directories_hotels_phone_display" varchar,
  	"version_directories_events_title" varchar,
  	"version_directories_events_subtitle" varchar,
  	"version_directories_events_note_label" varchar,
  	"version_office_aria_label" varchar,
  	"version_office_image_alt" varchar,
  	"version_office_phone_display" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_description" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"version_contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc6_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc6_a0_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc6_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc6_a1_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc6_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc6_a2_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc6_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc6_a3_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc6_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc6_a4_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc6_a5" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"reference" "enum_pc6_a5_reference"
  );
  
  CREATE TABLE "pc6_a5_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc6_a6" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"reference" "enum_pc6_a6_reference"
  );
  
  CREATE TABLE "pc6_a6_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc6" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"features_customized_image_id" integer,
  	"features_duration_image_id" integer,
  	"redesign_hero_image_id" integer,
  	"_status" "enum_pc6_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc6_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"lead_label" varchar,
  	"lead_title" varchar,
  	"lead_heading" varchar,
  	"features_customized_image_alt" varchar,
  	"features_customized_overline" varchar,
  	"features_customized_title" varchar,
  	"features_duration_image_alt" varchar,
  	"features_duration_overline" varchar,
  	"features_duration_title" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_description" varchar,
  	"contact_image_alt" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"redesign_hero_title" varchar,
  	"redesign_hero_description" varchar,
  	"redesign_hero_image_alt" varchar,
  	"redesign_hero_enquiry_label" varchar,
  	"redesign_services_title" varchar,
  	"redesign_services_note" varchar,
  	"redesign_services_management_prefix" varchar,
  	"redesign_services_management_label" varchar,
  	"redesign_services_management_suffix" varchar,
  	"redesign_services_japanese_prefix" varchar,
  	"redesign_services_japanese_label" varchar,
  	"redesign_services_japanese_suffix" varchar,
  	"redesign_process_title" varchar,
  	"redesign_contact_title" varchar,
  	"redesign_contact_description" varchar,
  	"redesign_form_aria_label" varchar,
  	"redesign_form_company_label" varchar,
  	"redesign_form_name_label" varchar,
  	"redesign_form_email_label" varchar,
  	"redesign_form_email_placeholder" varchar,
  	"redesign_form_phone_label" varchar,
  	"redesign_form_phone_placeholder" varchar,
  	"redesign_form_city_label" varchar,
  	"redesign_form_city_placeholder" varchar,
  	"redesign_form_area_label" varchar,
  	"redesign_form_area_placeholder" varchar,
  	"redesign_form_start_label" varchar,
  	"redesign_form_duration_label" varchar,
  	"redesign_form_duration_placeholder" varchar,
  	"redesign_form_residents_label" varchar,
  	"redesign_form_units_label" varchar,
  	"redesign_form_message_label" varchar,
  	"redesign_form_message_placeholder" varchar,
  	"redesign_form_submit_label" varchar,
  	"redesign_form_status" varchar,
  	"redesign_mobile_aria_label" varchar,
  	"redesign_mobile_enquiry_label" varchar,
  	"redesign_mobile_call_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc6_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc6_a0_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc6_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc6_a1_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc6_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc6_a2_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc6_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc6_a3_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc6_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc6_a4_v_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc6_a5_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" "enum__pc6_a5_v_reference",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc6_a5_v_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc6_a6_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" "enum__pc6_a6_v_reference",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc6_a6_v_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc6_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_features_customized_image_id" integer,
  	"version_features_duration_image_id" integer,
  	"version_redesign_hero_image_id" integer,
  	"version__status" "enum__pc6_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc6_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc6_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_lead_label" varchar,
  	"version_lead_title" varchar,
  	"version_lead_heading" varchar,
  	"version_features_customized_image_alt" varchar,
  	"version_features_customized_overline" varchar,
  	"version_features_customized_title" varchar,
  	"version_features_duration_image_alt" varchar,
  	"version_features_duration_overline" varchar,
  	"version_features_duration_title" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_description" varchar,
  	"version_contact_image_alt" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"version_redesign_hero_title" varchar,
  	"version_redesign_hero_description" varchar,
  	"version_redesign_hero_image_alt" varchar,
  	"version_redesign_hero_enquiry_label" varchar,
  	"version_redesign_services_title" varchar,
  	"version_redesign_services_note" varchar,
  	"version_redesign_services_management_prefix" varchar,
  	"version_redesign_services_management_label" varchar,
  	"version_redesign_services_management_suffix" varchar,
  	"version_redesign_services_japanese_prefix" varchar,
  	"version_redesign_services_japanese_label" varchar,
  	"version_redesign_services_japanese_suffix" varchar,
  	"version_redesign_process_title" varchar,
  	"version_redesign_contact_title" varchar,
  	"version_redesign_contact_description" varchar,
  	"version_redesign_form_aria_label" varchar,
  	"version_redesign_form_company_label" varchar,
  	"version_redesign_form_name_label" varchar,
  	"version_redesign_form_email_label" varchar,
  	"version_redesign_form_email_placeholder" varchar,
  	"version_redesign_form_phone_label" varchar,
  	"version_redesign_form_phone_placeholder" varchar,
  	"version_redesign_form_city_label" varchar,
  	"version_redesign_form_city_placeholder" varchar,
  	"version_redesign_form_area_label" varchar,
  	"version_redesign_form_area_placeholder" varchar,
  	"version_redesign_form_start_label" varchar,
  	"version_redesign_form_duration_label" varchar,
  	"version_redesign_form_duration_placeholder" varchar,
  	"version_redesign_form_residents_label" varchar,
  	"version_redesign_form_units_label" varchar,
  	"version_redesign_form_message_label" varchar,
  	"version_redesign_form_message_placeholder" varchar,
  	"version_redesign_form_submit_label" varchar,
  	"version_redesign_form_status" varchar,
  	"version_redesign_mobile_aria_label" varchar,
  	"version_redesign_mobile_enquiry_label" varchar,
  	"version_redesign_mobile_call_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc7_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer
  );
  
  CREATE TABLE "pc7_a0_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc7_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc7_a1_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc7_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc7_a2_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc7_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc7_a3_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc7" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"assets_maintenance_image_id" integer,
  	"assets_tenancy_image_id" integer,
  	"assets_tailored_image_id" integer,
  	"contacts_projects_href" varchar,
  	"contacts_projects_phone" varchar,
  	"contacts_facilities_href" varchar,
  	"contacts_facilities_phone" varchar,
  	"contacts_digital_email" varchar,
  	"contacts_digital_href" varchar,
  	"_status" "enum_pc7_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc7_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"services_overline" varchar,
  	"services_title" varchar,
  	"assets_title" varchar,
  	"assets_maintenance_image_alt" varchar,
  	"assets_maintenance_title" varchar,
  	"assets_tenancy_image_alt" varchar,
  	"assets_tenancy_title" varchar,
  	"assets_tailored_image_alt" varchar,
  	"assets_tailored_title" varchar,
  	"contacts_overline" varchar,
  	"contacts_title" varchar,
  	"contacts_projects_description" varchar,
  	"contacts_projects_name" varchar,
  	"contacts_projects_title" varchar,
  	"contacts_facilities_description" varchar,
  	"contacts_facilities_name" varchar,
  	"contacts_facilities_title" varchar,
  	"contacts_digital_description" varchar,
  	"contacts_digital_title" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_description" varchar,
  	"contact_image_alt" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc7_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc7_a0_v_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc7_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc7_a1_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc7_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc7_a2_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc7_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc7_a3_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc7_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_assets_maintenance_image_id" integer,
  	"version_assets_tenancy_image_id" integer,
  	"version_assets_tailored_image_id" integer,
  	"version_contacts_projects_href" varchar,
  	"version_contacts_projects_phone" varchar,
  	"version_contacts_facilities_href" varchar,
  	"version_contacts_facilities_phone" varchar,
  	"version_contacts_digital_email" varchar,
  	"version_contacts_digital_href" varchar,
  	"version__status" "enum__pc7_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc7_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc7_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_services_overline" varchar,
  	"version_services_title" varchar,
  	"version_assets_title" varchar,
  	"version_assets_maintenance_image_alt" varchar,
  	"version_assets_maintenance_title" varchar,
  	"version_assets_tenancy_image_alt" varchar,
  	"version_assets_tenancy_title" varchar,
  	"version_assets_tailored_image_alt" varchar,
  	"version_assets_tailored_title" varchar,
  	"version_contacts_overline" varchar,
  	"version_contacts_title" varchar,
  	"version_contacts_projects_description" varchar,
  	"version_contacts_projects_name" varchar,
  	"version_contacts_projects_title" varchar,
  	"version_contacts_facilities_description" varchar,
  	"version_contacts_facilities_name" varchar,
  	"version_contacts_facilities_title" varchar,
  	"version_contacts_digital_description" varchar,
  	"version_contacts_digital_title" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_description" varchar,
  	"version_contact_image_alt" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc8" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_pc8_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc8_locales" (
  	"gallery_title" varchar,
  	"gallery_categories_label" varchar,
  	"gallery_categories_hotels" varchar,
  	"gallery_categories_apartments" varchar,
  	"gallery_panel_label" varchar,
  	"gallery_image_label" varchar,
  	"gallery_open_image_label" varchar,
  	"gallery_generic_image_label" varchar,
  	"gallery_close_image_label" varchar,
  	"gallery_previous_image_label" varchar,
  	"gallery_next_image_label" varchar,
  	"gallery_image_count_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc8_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__pc8_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc8_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc8_v_locales" (
  	"version_gallery_title" varchar,
  	"version_gallery_categories_label" varchar,
  	"version_gallery_categories_hotels" varchar,
  	"version_gallery_categories_apartments" varchar,
  	"version_gallery_panel_label" varchar,
  	"version_gallery_image_label" varchar,
  	"version_gallery_open_image_label" varchar,
  	"version_gallery_generic_image_label" varchar,
  	"version_gallery_close_image_label" varchar,
  	"version_gallery_previous_image_label" varchar,
  	"version_gallery_next_image_label" varchar,
  	"version_gallery_image_count_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc9_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc9_a0_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pc9_a1_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc9_a2_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc9_a3_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pc9_a4_locales" (
  	"alt" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a6" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc9_a6_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a5" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar
  );
  
  CREATE TABLE "pc9_a5_locales" (
  	"alt" varchar,
  	"eyebrow" varchar,
  	"link_label" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a7" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc9_a7_locales" (
  	"name" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a9" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc9_a9_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9_a8" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar
  );
  
  CREATE TABLE "pc9_a8_locales" (
  	"alt" varchar,
  	"eyebrow" varchar,
  	"link_label" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc9" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"story_url" varchar,
  	"contact_phone" varchar,
  	"contact_href" varchar,
  	"_status" "enum_pc9_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc9_locales" (
  	"metadata_title" varchar,
  	"hero_title" varchar,
  	"redesign_title" varchar,
  	"redesign_request_proposal" varchar,
  	"redesign_see_capacities" varchar,
  	"redesign_event_types_title" varchar,
  	"redesign_description" varchar,
  	"redesign_contact_title" varchar,
  	"redesign_contact_description" varchar,
  	"story_overline" varchar,
  	"story_title" varchar,
  	"prime_locations_title" varchar,
  	"testimonials_overline" varchar,
  	"testimonials_title" varchar,
  	"testimonials_previous_label" varchar,
  	"testimonials_next_label" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_copy" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a0_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a1_v_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a2_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a3_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a4_v_locales" (
  	"alt" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a6_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a6_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a5_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a5_v_locales" (
  	"alt" varchar,
  	"eyebrow" varchar,
  	"link_label" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a7_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a7_v_locales" (
  	"name" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a9_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a9_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_a8_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc9_a8_v_locales" (
  	"alt" varchar,
  	"eyebrow" varchar,
  	"link_label" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc9_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_story_url" varchar,
  	"version_contact_phone" varchar,
  	"version_contact_href" varchar,
  	"version__status" "enum__pc9_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc9_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc9_v_locales" (
  	"version_metadata_title" varchar,
  	"version_hero_title" varchar,
  	"version_redesign_title" varchar,
  	"version_redesign_request_proposal" varchar,
  	"version_redesign_see_capacities" varchar,
  	"version_redesign_event_types_title" varchar,
  	"version_redesign_description" varchar,
  	"version_redesign_contact_title" varchar,
  	"version_redesign_contact_description" varchar,
  	"version_story_overline" varchar,
  	"version_story_title" varchar,
  	"version_prime_locations_title" varchar,
  	"version_testimonials_overline" varchar,
  	"version_testimonials_title" varchar,
  	"version_testimonials_previous_label" varchar,
  	"version_testimonials_next_label" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_copy" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"version_contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc10" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_pc10_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc10_locales" (
  	"cities_ahmedabad" varchar,
  	"cities_chennai" varchar,
  	"cities_delhi" varchar,
  	"cities_gurugram" varchar,
  	"cities_mumbai" varchar,
  	"cities_noida" varchar,
  	"cities_pune" varchar,
  	"hotels_metadata_title" varchar,
  	"hotels_metadata_description" varchar,
  	"hotels_title" varchar,
  	"hotels_city_prompt" varchar,
  	"hotels_filter_placeholder" varchar,
  	"hotels_city_metadata_delhi_title" varchar,
  	"hotels_city_metadata_delhi_description" varchar,
  	"hotels_city_metadata_gurugram_title" varchar,
  	"hotels_city_metadata_gurugram_description" varchar,
  	"hotels_city_metadata_noida_title" varchar,
  	"hotels_city_metadata_noida_description" varchar,
  	"hotels_city_metadata_pune_title" varchar,
  	"hotels_city_metadata_pune_description" varchar,
  	"hotels_upcoming_title" varchar,
  	"service_apartments_metadata_title" varchar,
  	"service_apartments_metadata_description" varchar,
  	"service_apartments_title" varchar,
  	"service_apartments_city_prompt" varchar,
  	"service_apartments_filter_placeholder" varchar,
  	"service_apartments_city_metadata_ahmedabad_title" varchar,
  	"service_apartments_city_metadata_chennai_title" varchar,
  	"service_apartments_city_metadata_delhi_title" varchar,
  	"service_apartments_city_metadata_delhi_description" varchar,
  	"service_apartments_city_metadata_gurugram_title" varchar,
  	"service_apartments_city_metadata_gurugram_description" varchar,
  	"service_apartments_city_metadata_mumbai_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc10_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__pc10_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc10_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc10_v_locales" (
  	"version_cities_ahmedabad" varchar,
  	"version_cities_chennai" varchar,
  	"version_cities_delhi" varchar,
  	"version_cities_gurugram" varchar,
  	"version_cities_mumbai" varchar,
  	"version_cities_noida" varchar,
  	"version_cities_pune" varchar,
  	"version_hotels_metadata_title" varchar,
  	"version_hotels_metadata_description" varchar,
  	"version_hotels_title" varchar,
  	"version_hotels_city_prompt" varchar,
  	"version_hotels_filter_placeholder" varchar,
  	"version_hotels_city_metadata_delhi_title" varchar,
  	"version_hotels_city_metadata_delhi_description" varchar,
  	"version_hotels_city_metadata_gurugram_title" varchar,
  	"version_hotels_city_metadata_gurugram_description" varchar,
  	"version_hotels_city_metadata_noida_title" varchar,
  	"version_hotels_city_metadata_noida_description" varchar,
  	"version_hotels_city_metadata_pune_title" varchar,
  	"version_hotels_city_metadata_pune_description" varchar,
  	"version_hotels_upcoming_title" varchar,
  	"version_service_apartments_metadata_title" varchar,
  	"version_service_apartments_metadata_description" varchar,
  	"version_service_apartments_title" varchar,
  	"version_service_apartments_city_prompt" varchar,
  	"version_service_apartments_filter_placeholder" varchar,
  	"version_service_apartments_city_metadata_ahmedabad_title" varchar,
  	"version_service_apartments_city_metadata_chennai_title" varchar,
  	"version_service_apartments_city_metadata_delhi_title" varchar,
  	"version_service_apartments_city_metadata_delhi_description" varchar,
  	"version_service_apartments_city_metadata_gurugram_title" varchar,
  	"version_service_apartments_city_metadata_gurugram_description" varchar,
  	"version_service_apartments_city_metadata_mumbai_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc11_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"venue_key" "enum_pc11_a1_venue_key",
  	"image_key" "enum_pc11_a1_image_key",
  	"image_id" integer
  );
  
  CREATE TABLE "pc11_a1_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc11_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"featured_card_venue_key" "enum_pc11_a0_featured_card_venue_key",
  	"featured_card_image_key" "enum_pc11_a0_featured_card_image_key",
  	"featured_card_image_id" integer
  );
  
  CREATE TABLE "pc11_a0_locales" (
  	"featured_card_title" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc11_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"venue_key" "enum_pc11_a3_venue_key",
  	"image_key" "enum_pc11_a3_image_key",
  	"image_id" integer
  );
  
  CREATE TABLE "pc11_a3_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc11_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"featured_card_image_id" integer
  );
  
  CREATE TABLE "pc11_a2_locales" (
  	"featured_card_title" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc11_a5" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pc11_a5_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc11_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"featured_card_venue_key" "enum_pc11_a4_featured_card_venue_key",
  	"featured_card_image_key" "enum_pc11_a4_featured_card_image_key"
  );
  
  CREATE TABLE "pc11" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_phone" varchar,
  	"contact_href" varchar,
  	"locations_gurugram_image_id" integer,
  	"locations_new_delhi_image_id" integer,
  	"locations_pune_image_id" integer,
  	"_status" "enum_pc11_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc11_locales" (
  	"explore_label" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_copy" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"contact_image_alt" varchar,
  	"locations_gurugram_metadata_title" varchar,
  	"locations_gurugram_metadata_description" varchar,
  	"locations_gurugram_description" varchar,
  	"locations_gurugram_eyebrow" varchar,
  	"locations_gurugram_hero_title" varchar,
  	"locations_gurugram_title" varchar,
  	"locations_new_delhi_metadata_title" varchar,
  	"locations_new_delhi_description" varchar,
  	"locations_new_delhi_eyebrow" varchar,
  	"locations_new_delhi_hero_title" varchar,
  	"locations_new_delhi_title" varchar,
  	"locations_pune_metadata_title" varchar,
  	"locations_pune_description" varchar,
  	"locations_pune_eyebrow" varchar,
  	"locations_pune_hero_title" varchar,
  	"locations_pune_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc11_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"venue_key" "enum__pc11_a1_v_venue_key",
  	"image_key" "enum__pc11_a1_v_image_key",
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc11_a1_v_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc11_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"featured_card_venue_key" "enum__pc11_a0_v_featured_card_venue_key",
  	"featured_card_image_key" "enum__pc11_a0_v_featured_card_image_key",
  	"featured_card_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc11_a0_v_locales" (
  	"featured_card_title" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc11_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"venue_key" "enum__pc11_a3_v_venue_key",
  	"image_key" "enum__pc11_a3_v_image_key",
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc11_a3_v_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc11_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"featured_card_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc11_a2_v_locales" (
  	"featured_card_title" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc11_a5_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc11_a5_v_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc11_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"featured_card_venue_key" "enum__pc11_a4_v_featured_card_venue_key",
  	"featured_card_image_key" "enum__pc11_a4_v_featured_card_image_key",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc11_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_contact_phone" varchar,
  	"version_contact_href" varchar,
  	"version_locations_gurugram_image_id" integer,
  	"version_locations_new_delhi_image_id" integer,
  	"version_locations_pune_image_id" integer,
  	"version__status" "enum__pc11_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc11_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc11_v_locales" (
  	"version_explore_label" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_copy" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"version_contact_image_alt" varchar,
  	"version_locations_gurugram_metadata_title" varchar,
  	"version_locations_gurugram_metadata_description" varchar,
  	"version_locations_gurugram_description" varchar,
  	"version_locations_gurugram_eyebrow" varchar,
  	"version_locations_gurugram_hero_title" varchar,
  	"version_locations_gurugram_title" varchar,
  	"version_locations_new_delhi_metadata_title" varchar,
  	"version_locations_new_delhi_description" varchar,
  	"version_locations_new_delhi_eyebrow" varchar,
  	"version_locations_new_delhi_hero_title" varchar,
  	"version_locations_new_delhi_title" varchar,
  	"version_locations_pune_metadata_title" varchar,
  	"version_locations_pune_description" varchar,
  	"version_locations_pune_eyebrow" varchar,
  	"version_locations_pune_hero_title" varchar,
  	"version_locations_pune_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc12" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_pc12_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc12_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"title" varchar,
  	"redesign_title" varchar,
  	"redesign_description" varchar,
  	"redesign_category_label" varchar,
  	"redesign_more_posts_label" varchar,
  	"redesign_previous_posts_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc12_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__pc12_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc12_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc12_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_title" varchar,
  	"version_redesign_title" varchar,
  	"version_redesign_description" varchar,
  	"version_redesign_category_label" varchar,
  	"version_redesign_more_posts_label" varchar,
  	"version_redesign_previous_posts_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc13_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc13_a0_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric
  );
  
  CREATE TABLE "pc13_a1_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc13_a3_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pc13_a2_icon"
  );
  
  CREATE TABLE "pc13_a2_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc13_a4_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a5" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc13_a5_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a6" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc13_a6_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a7" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer
  );
  
  CREATE TABLE "pc13_a7_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a8" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc13_a8_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a9" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc13_a9_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13_a10" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc13_a10_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc13" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"introduction_brand_name" varchar,
  	"introduction_image_id" integer,
  	"promise_hotels_image_id" integer,
  	"promise_apartments_image_id" integer,
  	"redesign_history_image_id" integer,
  	"_status" "enum_pc13_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc13_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"introduction_overline" varchar,
  	"introduction_title" varchar,
  	"introduction_image_alt" varchar,
  	"introduction_label" varchar,
  	"introduction_statistics_aria_label" varchar,
  	"introduction_value_suffix" varchar,
  	"offerings_title" varchar,
  	"promise_title" varchar,
  	"promise_hotels_title" varchar,
  	"promise_hotels_image_alt" varchar,
  	"promise_apartments_title" varchar,
  	"promise_apartments_lead" varchar,
  	"promise_apartments_closing" varchar,
  	"promise_apartments_book_now" varchar,
  	"promise_apartments_image_alt" varchar,
  	"values_title" varchar,
  	"directors_title" varchar,
  	"directors_know_more" varchar,
  	"directors_close_profile" varchar,
  	"directors_linkedin_label" varchar,
  	"team_title" varchar,
  	"team_linkedin_label" varchar,
  	"redesign_story_title" varchar,
  	"redesign_beginning_label" varchar,
  	"redesign_today_label" varchar,
  	"redesign_explore_all_stays" varchar,
  	"redesign_history_image_alt" varchar,
  	"redesign_sister_title" varchar,
  	"redesign_sister_description" varchar,
  	"redesign_team_introduction" varchar,
  	"redesign_team_title" varchar,
  	"redesign_board_title" varchar,
  	"redesign_leadership_title" varchar,
  	"redesign_leadership_description" varchar,
  	"redesign_learn_about" varchar,
  	"redesign_less_label" varchar,
  	"redesign_linkedin_label" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_description" varchar,
  	"contact_image_alt" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a0_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a1_v_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a3_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pc13_a2_v_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a2_v_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a4_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a5_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a5_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a6_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a6_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a7_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a7_v_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a8_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a8_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a9_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a9_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_a10_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc13_a10_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc13_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_introduction_brand_name" varchar,
  	"version_introduction_image_id" integer,
  	"version_promise_hotels_image_id" integer,
  	"version_promise_apartments_image_id" integer,
  	"version_redesign_history_image_id" integer,
  	"version__status" "enum__pc13_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc13_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc13_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_introduction_overline" varchar,
  	"version_introduction_title" varchar,
  	"version_introduction_image_alt" varchar,
  	"version_introduction_label" varchar,
  	"version_introduction_statistics_aria_label" varchar,
  	"version_introduction_value_suffix" varchar,
  	"version_offerings_title" varchar,
  	"version_promise_title" varchar,
  	"version_promise_hotels_title" varchar,
  	"version_promise_hotels_image_alt" varchar,
  	"version_promise_apartments_title" varchar,
  	"version_promise_apartments_lead" varchar,
  	"version_promise_apartments_closing" varchar,
  	"version_promise_apartments_book_now" varchar,
  	"version_promise_apartments_image_alt" varchar,
  	"version_values_title" varchar,
  	"version_directors_title" varchar,
  	"version_directors_know_more" varchar,
  	"version_directors_close_profile" varchar,
  	"version_directors_linkedin_label" varchar,
  	"version_team_title" varchar,
  	"version_team_linkedin_label" varchar,
  	"version_redesign_story_title" varchar,
  	"version_redesign_beginning_label" varchar,
  	"version_redesign_today_label" varchar,
  	"version_redesign_explore_all_stays" varchar,
  	"version_redesign_history_image_alt" varchar,
  	"version_redesign_sister_title" varchar,
  	"version_redesign_sister_description" varchar,
  	"version_redesign_team_introduction" varchar,
  	"version_redesign_team_title" varchar,
  	"version_redesign_board_title" varchar,
  	"version_redesign_leadership_title" varchar,
  	"version_redesign_leadership_description" varchar,
  	"version_redesign_learn_about" varchar,
  	"version_redesign_less_label" varchar,
  	"version_redesign_linkedin_label" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_description" varchar,
  	"version_contact_image_alt" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc14_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc14_a0_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc14_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc14_a1_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc14_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc14_a2_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc14_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc14_a3_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc14_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc14_a4_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc14" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_venue_key" "enum_pc14_hero_venue_key",
  	"hero_image_key" "enum_pc14_hero_image_key",
  	"features_experience_image_key" "enum_pc14_features_experience_image_key",
  	"features_experience_link_href" varchar,
  	"features_menu_image_key" "enum_pc14_features_menu_image_key",
  	"features_atmosphere_image_key" "enum_pc14_features_atmosphere_image_key",
  	"location_image_key" "enum_pc14_location_image_key",
  	"location_map_href" varchar,
  	"contact_phone" varchar,
  	"contact_href" varchar,
  	"_status" "enum_pc14_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc14_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"introduction_eyebrow" varchar,
  	"introduction_title" varchar,
  	"introduction_description" varchar,
  	"features_experience_eyebrow" varchar,
  	"features_experience_link_label" varchar,
  	"features_experience_title" varchar,
  	"features_menu_title" varchar,
  	"features_atmosphere_title" varchar,
  	"facts_title" varchar,
  	"location_title" varchar,
  	"location_map_label" varchar,
  	"location_map_title" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_copy" varchar,
  	"contact_image_alt" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc14_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc14_a0_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc14_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc14_a1_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc14_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc14_a2_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc14_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc14_a3_v_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc14_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc14_a4_v_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc14_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_venue_key" "enum__pc14_v_version_hero_venue_key",
  	"version_hero_image_key" "enum__pc14_v_version_hero_image_key",
  	"version_features_experience_image_key" "enum__pc14_v_version_features_experience_image_key",
  	"version_features_experience_link_href" varchar,
  	"version_features_menu_image_key" "enum__pc14_v_version_features_menu_image_key",
  	"version_features_atmosphere_image_key" "enum__pc14_v_version_features_atmosphere_image_key",
  	"version_location_image_key" "enum__pc14_v_version_location_image_key",
  	"version_location_map_href" varchar,
  	"version_contact_phone" varchar,
  	"version_contact_href" varchar,
  	"version__status" "enum__pc14_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc14_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc14_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_introduction_eyebrow" varchar,
  	"version_introduction_title" varchar,
  	"version_introduction_description" varchar,
  	"version_features_experience_eyebrow" varchar,
  	"version_features_experience_link_label" varchar,
  	"version_features_experience_title" varchar,
  	"version_features_menu_title" varchar,
  	"version_features_atmosphere_title" varchar,
  	"version_facts_title" varchar,
  	"version_location_title" varchar,
  	"version_location_map_label" varchar,
  	"version_location_map_title" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_copy" varchar,
  	"version_contact_image_alt" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc15_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc15_a0_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc15" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"thank_you_image_id" integer,
  	"thank_you_home_href" varchar,
  	"booking_confirmation_phone" varchar,
  	"booking_confirmation_contact_href" varchar,
  	"_status" "enum_pc15_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc15_locales" (
  	"thank_you_metadata_title" varchar,
  	"thank_you_hero_title" varchar,
  	"thank_you_image_alt" varchar,
  	"thank_you_message" varchar,
  	"thank_you_home_label" varchar,
  	"thank_you_redesign_title" varchar,
  	"thank_you_redesign_notice" varchar,
  	"thank_you_redesign_next_title" varchar,
  	"thank_you_redesign_contact_title" varchar,
  	"thank_you_redesign_contact_description" varchar,
  	"thank_you_redesign_direct_label" varchar,
  	"thank_you_redesign_home_label" varchar,
  	"thank_you_redesign_stays_label" varchar,
  	"booking_confirmation_metadata_title" varchar,
  	"booking_confirmation_hero_title" varchar,
  	"booking_confirmation_title" varchar,
  	"booking_confirmation_provider_status" varchar,
  	"booking_confirmation_support_guidance" varchar,
  	"booking_confirmation_call_label" varchar,
  	"booking_confirmation_contact_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc15_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc15_a0_v_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc15_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_thank_you_image_id" integer,
  	"version_thank_you_home_href" varchar,
  	"version_booking_confirmation_phone" varchar,
  	"version_booking_confirmation_contact_href" varchar,
  	"version__status" "enum__pc15_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc15_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc15_v_locales" (
  	"version_thank_you_metadata_title" varchar,
  	"version_thank_you_hero_title" varchar,
  	"version_thank_you_image_alt" varchar,
  	"version_thank_you_message" varchar,
  	"version_thank_you_home_label" varchar,
  	"version_thank_you_redesign_title" varchar,
  	"version_thank_you_redesign_notice" varchar,
  	"version_thank_you_redesign_next_title" varchar,
  	"version_thank_you_redesign_contact_title" varchar,
  	"version_thank_you_redesign_contact_description" varchar,
  	"version_thank_you_redesign_direct_label" varchar,
  	"version_thank_you_redesign_home_label" varchar,
  	"version_thank_you_redesign_stays_label" varchar,
  	"version_booking_confirmation_metadata_title" varchar,
  	"version_booking_confirmation_hero_title" varchar,
  	"version_booking_confirmation_title" varchar,
  	"version_booking_confirmation_provider_status" varchar,
  	"version_booking_confirmation_support_guidance" varchar,
  	"version_booking_confirmation_call_label" varchar,
  	"version_booking_confirmation_contact_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc16_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc16_a0_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc16_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pc16_a1_icon"
  );
  
  CREATE TABLE "pc16_a1_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc16_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer
  );
  
  CREATE TABLE "pc16_a2_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc16" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"_status" "enum_pc16_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc16_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"lead_label" varchar,
  	"lead_title" varchar,
  	"differences_overline" varchar,
  	"differences_title" varchar,
  	"reasons_title" varchar,
  	"leadership_title" varchar,
  	"leadership_description" varchar,
  	"leadership_know_more" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_description" varchar,
  	"contact_image_alt" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc16_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc16_a0_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc16_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pc16_a1_v_icon",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc16_a1_v_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc16_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc16_a2_v_locales" (
  	"description" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc16_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version__status" "enum__pc16_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc16_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc16_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_lead_label" varchar,
  	"version_lead_title" varchar,
  	"version_differences_overline" varchar,
  	"version_differences_title" varchar,
  	"version_reasons_title" varchar,
  	"version_leadership_title" varchar,
  	"version_leadership_description" varchar,
  	"version_leadership_know_more" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_description" varchar,
  	"version_contact_image_alt" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc17_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc17_a0_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc17_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc17_a1_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc17_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc17_a2_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc17_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc17_a3_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc17_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc17_a4_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc17_a5" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc17_a5_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc17_a6" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc17_a6_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc17" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reporting_email" varchar,
  	"reporting_contact_name" varchar,
  	"_status" "enum_pc17_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc17_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"introduction_title" varchar,
  	"reportable_title" varchar,
  	"reportable_introduction" varchar,
  	"reporting_title" varchar,
  	"reporting_introduction" varchar,
  	"reporting_email_label" varchar,
  	"reporting_written_label" varchar,
  	"reporting_recipient_title" varchar,
  	"reporting_contact_label" varchar,
  	"reporting_anonymity" varchar,
  	"applicability_title" varchar,
  	"applicability_introduction" varchar,
  	"commitments_title" varchar,
  	"exclusions_title" varchar,
  	"exclusions_introduction" varchar,
  	"responsibility_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc17_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc17_a0_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc17_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc17_a1_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc17_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc17_a2_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc17_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc17_a3_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc17_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc17_a4_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc17_a5_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc17_a5_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc17_a6_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc17_a6_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc17_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_reporting_email" varchar,
  	"version_reporting_contact_name" varchar,
  	"version__status" "enum__pc17_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc17_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc17_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_introduction_title" varchar,
  	"version_reportable_title" varchar,
  	"version_reportable_introduction" varchar,
  	"version_reporting_title" varchar,
  	"version_reporting_introduction" varchar,
  	"version_reporting_email_label" varchar,
  	"version_reporting_written_label" varchar,
  	"version_reporting_recipient_title" varchar,
  	"version_reporting_contact_label" varchar,
  	"version_reporting_anonymity" varchar,
  	"version_applicability_title" varchar,
  	"version_applicability_introduction" varchar,
  	"version_commitments_title" varchar,
  	"version_exclusions_title" varchar,
  	"version_exclusions_introduction" varchar,
  	"version_responsibility_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc18_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc18_a0_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc18_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"venue_key" "enum_pc18_a1_venue_key",
  	"image_key" "enum_pc18_a1_image_key",
  	"link_href" varchar
  );
  
  CREATE TABLE "pc18_a1_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc18_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc18_a2_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc18" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"contact_phone" varchar,
  	"contact_href" varchar,
  	"redesign_hero_image_id" integer,
  	"redesign_cafe_image_id" integer,
  	"redesign_asagao_image_id" integer,
  	"_status" "enum_pc18_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc18_locales" (
  	"metadata_title" varchar,
  	"hero_title" varchar,
  	"introduction_eyebrow" varchar,
  	"introduction_title" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_copy" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"contact_image_alt" varchar,
  	"redesign_description" varchar,
  	"redesign_locations_title" varchar,
  	"redesign_locations_description" varchar,
  	"redesign_cafe_description" varchar,
  	"redesign_asagao_title" varchar,
  	"redesign_asagao_description" varchar,
  	"redesign_contact_title" varchar,
  	"redesign_hero_alt" varchar,
  	"redesign_cafe_alt" varchar,
  	"redesign_bar_alt" varchar,
  	"redesign_cafe_eyebrow" varchar,
  	"redesign_cafe_locations_label" varchar,
  	"redesign_book_table" varchar,
  	"redesign_contact_description" varchar,
  	"redesign_call_label" varchar,
  	"redesign_cafe_locations_link" varchar,
  	"redesign_asagao_link" varchar,
  	"redesign_locations_label" varchar,
  	"redesign_directions_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc18_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc18_a0_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc18_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"venue_key" "enum__pc18_a1_v_venue_key",
  	"image_key" "enum__pc18_a1_v_image_key",
  	"link_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc18_a1_v_locales" (
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc18_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc18_a2_v_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc18_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_contact_phone" varchar,
  	"version_contact_href" varchar,
  	"version_redesign_hero_image_id" integer,
  	"version_redesign_cafe_image_id" integer,
  	"version_redesign_asagao_image_id" integer,
  	"version__status" "enum__pc18_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc18_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc18_v_locales" (
  	"version_metadata_title" varchar,
  	"version_hero_title" varchar,
  	"version_introduction_eyebrow" varchar,
  	"version_introduction_title" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_copy" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"version_contact_image_alt" varchar,
  	"version_redesign_description" varchar,
  	"version_redesign_locations_title" varchar,
  	"version_redesign_locations_description" varchar,
  	"version_redesign_cafe_description" varchar,
  	"version_redesign_asagao_title" varchar,
  	"version_redesign_asagao_description" varchar,
  	"version_redesign_contact_title" varchar,
  	"version_redesign_hero_alt" varchar,
  	"version_redesign_cafe_alt" varchar,
  	"version_redesign_bar_alt" varchar,
  	"version_redesign_cafe_eyebrow" varchar,
  	"version_redesign_cafe_locations_label" varchar,
  	"version_redesign_book_table" varchar,
  	"version_redesign_contact_description" varchar,
  	"version_redesign_call_label" varchar,
  	"version_redesign_cafe_locations_link" varchar,
  	"version_redesign_asagao_link" varchar,
  	"version_redesign_locations_label" varchar,
  	"version_redesign_directions_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc19_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc19_a2_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc19_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"venue_key" "enum_pc19_a1_venue_key",
  	"image_key" "enum_pc19_a1_image_key",
  	"link_href" varchar
  );
  
  CREATE TABLE "pc19_a1_locales" (
  	"eyebrow" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc19_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"reference" "enum_pc19_a0_reference"
  );
  
  CREATE TABLE "pc19_a0_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc19" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"contact_phone" varchar,
  	"contact_href" varchar,
  	"_status" "enum_pc19_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc19_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"introduction_title" varchar,
  	"introduction_description" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_copy" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc19_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc19_a2_v_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc19_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"venue_key" "enum__pc19_a1_v_venue_key",
  	"image_key" "enum__pc19_a1_v_image_key",
  	"link_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc19_a1_v_locales" (
  	"eyebrow" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc19_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" "enum__pc19_a0_v_reference",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc19_a0_v_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc19_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_contact_phone" varchar,
  	"version_contact_href" varchar,
  	"version__status" "enum__pc19_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc19_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc19_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_introduction_title" varchar,
  	"version_introduction_description" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_copy" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"version_contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc20" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_pc20_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc20_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"breadcrumb_aria_label" varchar,
  	"breadcrumb_home" varchar,
  	"breadcrumb_section" varchar,
  	"title" varchar,
  	"introduction" varchar,
  	"properties_title" varchar,
  	"view_all_stays" varchar,
  	"events_label" varchar,
  	"cta_title" varchar,
  	"cta_primary" varchar,
  	"cta_secondary" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc20_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__pc20_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc20_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc20_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_breadcrumb_aria_label" varchar,
  	"version_breadcrumb_home" varchar,
  	"version_breadcrumb_section" varchar,
  	"version_title" varchar,
  	"version_introduction" varchar,
  	"version_properties_title" varchar,
  	"version_view_all_stays" varchar,
  	"version_events_label" varchar,
  	"version_cta_title" varchar,
  	"version_cta_primary" varchar,
  	"version_cta_secondary" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc21_a1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc21_a1_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc21_a2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc21_a2_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc21_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"venue_key" "enum_pc21_a0_venue_key",
  	"image_key" "enum_pc21_a0_image_key"
  );
  
  CREATE TABLE "pc21_a0_locales" (
  	"alt" varchar,
  	"link_label" varchar,
  	"title" varchar,
  	"eyebrow" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc21_a3" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pc21_a3_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc21_a4" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"venue_key" "enum_pc21_a4_venue_key",
  	"href" varchar
  );
  
  CREATE TABLE "pc21_a4_locales" (
  	"address" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc21" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"menu_image_id" integer,
  	"reservation_href" varchar,
  	"contact_phone" varchar,
  	"contact_href" varchar,
  	"_status" "enum_pc21_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc21_locales" (
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"hero_title" varchar,
  	"introduction_eyebrow" varchar,
  	"introduction_title" varchar,
  	"introduction_description" varchar,
  	"locations_introduction_eyebrow" varchar,
  	"locations_introduction_title" varchar,
  	"locations_introduction_description" varchar,
  	"menu_alt" varchar,
  	"menu_title" varchar,
  	"reservation_overline" varchar,
  	"reservation_title" varchar,
  	"reservation_copy" varchar,
  	"reservation_label" varchar,
  	"location_panel_aria_label" varchar,
  	"location_panel_link_label" varchar,
  	"location_panel_property_link_label" varchar,
  	"contact_overline" varchar,
  	"contact_title" varchar,
  	"contact_copy" varchar,
  	"contact_contact_label" varchar,
  	"contact_expert_label" varchar,
  	"contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc21_a1_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc21_a1_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc21_a2_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc21_a2_v_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc21_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"venue_key" "enum__pc21_a0_v_venue_key",
  	"image_key" "enum__pc21_a0_v_image_key",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc21_a0_v_locales" (
  	"alt" varchar,
  	"link_label" varchar,
  	"title" varchar,
  	"eyebrow" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc21_a3_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc21_a3_v_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc21_a4_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"venue_key" "enum__pc21_a4_v_venue_key",
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc21_a4_v_locales" (
  	"address" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc21_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_image_id" integer,
  	"version_menu_image_id" integer,
  	"version_reservation_href" varchar,
  	"version_contact_phone" varchar,
  	"version_contact_href" varchar,
  	"version__status" "enum__pc21_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc21_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc21_v_locales" (
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"version_hero_title" varchar,
  	"version_introduction_eyebrow" varchar,
  	"version_introduction_title" varchar,
  	"version_introduction_description" varchar,
  	"version_locations_introduction_eyebrow" varchar,
  	"version_locations_introduction_title" varchar,
  	"version_locations_introduction_description" varchar,
  	"version_menu_alt" varchar,
  	"version_menu_title" varchar,
  	"version_reservation_overline" varchar,
  	"version_reservation_title" varchar,
  	"version_reservation_copy" varchar,
  	"version_reservation_label" varchar,
  	"version_location_panel_aria_label" varchar,
  	"version_location_panel_link_label" varchar,
  	"version_location_panel_property_link_label" varchar,
  	"version_contact_overline" varchar,
  	"version_contact_title" varchar,
  	"version_contact_copy" varchar,
  	"version_contact_contact_label" varchar,
  	"version_contact_expert_label" varchar,
  	"version_contact_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc22_a0" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "pc22_a0_locales" (
  	"title" varchar,
  	"description" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pc22" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_pc22_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc22_locales" (
  	"title" varchar,
  	"routes_aria_label" varchar,
  	"reservations_label" varchar,
  	"office_label" varchar,
  	"faqs_title" varchar,
  	"direct_title" varchar,
  	"direct_description" varchar,
  	"direct_apartments" varchar,
  	"direct_hotels" varchar,
  	"direct_hotels_description" varchar,
  	"direct_events" varchar,
  	"direct_events_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc22_a0_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pc22_a0_v_locales" (
  	"title" varchar,
  	"description" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc22_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__pc22_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc22_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc22_v_locales" (
  	"version_title" varchar,
  	"version_routes_aria_label" varchar,
  	"version_reservations_label" varchar,
  	"version_office_label" varchar,
  	"version_faqs_title" varchar,
  	"version_direct_title" varchar,
  	"version_direct_description" varchar,
  	"version_direct_apartments" varchar,
  	"version_direct_hotels" varchar,
  	"version_direct_hotels_description" varchar,
  	"version_direct_events" varchar,
  	"version_direct_events_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pc23" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_pc23_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pc23_locales" (
  	"title" varchar,
  	"eyebrow" varchar,
  	"description" varchar,
  	"metadata_title" varchar,
  	"metadata_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pc23_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__pc23_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pc23_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_pc23_v_locales" (
  	"version_title" varchar,
  	"version_eyebrow" varchar,
  	"version_description" varchar,
  	"version_metadata_title" varchar,
  	"version_metadata_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pc0_a0" ADD CONSTRAINT "pc0_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc0_a0_locales" ADD CONSTRAINT "pc0_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc0_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc0_a2" ADD CONSTRAINT "pc0_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc0_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc0_a2_locales" ADD CONSTRAINT "pc0_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc0_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc0_a1" ADD CONSTRAINT "pc0_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc0_a1_locales" ADD CONSTRAINT "pc0_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc0_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc0" ADD CONSTRAINT "pc0_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc0_locales" ADD CONSTRAINT "pc0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc0_a0_v" ADD CONSTRAINT "_pc0_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc0_a0_v_locales" ADD CONSTRAINT "_pc0_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc0_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc0_a2_v" ADD CONSTRAINT "_pc0_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc0_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc0_a2_v_locales" ADD CONSTRAINT "_pc0_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc0_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc0_a1_v" ADD CONSTRAINT "_pc0_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc0_a1_v_locales" ADD CONSTRAINT "_pc0_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc0_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc0_v" ADD CONSTRAINT "_pc0_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc0_v_locales" ADD CONSTRAINT "_pc0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a0" ADD CONSTRAINT "pc1_a0_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc1_a0" ADD CONSTRAINT "pc1_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a0_locales" ADD CONSTRAINT "pc1_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a1" ADD CONSTRAINT "pc1_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a1_locales" ADD CONSTRAINT "pc1_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a2" ADD CONSTRAINT "pc1_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a2_locales" ADD CONSTRAINT "pc1_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a3" ADD CONSTRAINT "pc1_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a3_locales" ADD CONSTRAINT "pc1_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a4" ADD CONSTRAINT "pc1_a4_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc1_a4" ADD CONSTRAINT "pc1_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a4_locales" ADD CONSTRAINT "pc1_a4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a5" ADD CONSTRAINT "pc1_a5_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc1_a5" ADD CONSTRAINT "pc1_a5_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a5_locales" ADD CONSTRAINT "pc1_a5_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a7" ADD CONSTRAINT "pc1_a7_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a7_locales" ADD CONSTRAINT "pc1_a7_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a6" ADD CONSTRAINT "pc1_a6_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1_a6_locales" ADD CONSTRAINT "pc1_a6_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1_a6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc1" ADD CONSTRAINT "pc1_introduction_image_id_media_id_fk" FOREIGN KEY ("introduction_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc1" ADD CONSTRAINT "pc1_stay_overview_business_image_id_media_id_fk" FOREIGN KEY ("stay_overview_business_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc1" ADD CONSTRAINT "pc1_stay_overview_apartments_image_id_media_id_fk" FOREIGN KEY ("stay_overview_apartments_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc1_locales" ADD CONSTRAINT "pc1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a0_v" ADD CONSTRAINT "_pc1_a0_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc1_a0_v" ADD CONSTRAINT "_pc1_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a0_v_locales" ADD CONSTRAINT "_pc1_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a1_v" ADD CONSTRAINT "_pc1_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a1_v_locales" ADD CONSTRAINT "_pc1_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a2_v" ADD CONSTRAINT "_pc1_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a2_v_locales" ADD CONSTRAINT "_pc1_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a3_v" ADD CONSTRAINT "_pc1_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a3_v_locales" ADD CONSTRAINT "_pc1_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a4_v" ADD CONSTRAINT "_pc1_a4_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc1_a4_v" ADD CONSTRAINT "_pc1_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a4_v_locales" ADD CONSTRAINT "_pc1_a4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a5_v" ADD CONSTRAINT "_pc1_a5_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc1_a5_v" ADD CONSTRAINT "_pc1_a5_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a5_v_locales" ADD CONSTRAINT "_pc1_a5_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a7_v" ADD CONSTRAINT "_pc1_a7_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a7_v_locales" ADD CONSTRAINT "_pc1_a7_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a7_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a6_v" ADD CONSTRAINT "_pc1_a6_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_a6_v_locales" ADD CONSTRAINT "_pc1_a6_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_a6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc1_v" ADD CONSTRAINT "_pc1_v_version_introduction_image_id_media_id_fk" FOREIGN KEY ("version_introduction_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc1_v" ADD CONSTRAINT "_pc1_v_version_stay_overview_business_image_id_media_id_fk" FOREIGN KEY ("version_stay_overview_business_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc1_v" ADD CONSTRAINT "_pc1_v_version_stay_overview_apartments_image_id_media_id_fk" FOREIGN KEY ("version_stay_overview_apartments_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc1_v_locales" ADD CONSTRAINT "_pc1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc2_locales" ADD CONSTRAINT "pc2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc2_v_locales" ADD CONSTRAINT "_pc2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc3" ADD CONSTRAINT "pc3_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc3_locales" ADD CONSTRAINT "pc3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc3_v" ADD CONSTRAINT "_pc3_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc3_v_locales" ADD CONSTRAINT "_pc3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc4_a0" ADD CONSTRAINT "pc4_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc4_a0_locales" ADD CONSTRAINT "pc4_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc4_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc4_locales" ADD CONSTRAINT "pc4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc4_a0_v" ADD CONSTRAINT "_pc4_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc4_a0_v_locales" ADD CONSTRAINT "_pc4_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc4_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc4_v_locales" ADD CONSTRAINT "_pc4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a0" ADD CONSTRAINT "pc5_a0_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc5_a0" ADD CONSTRAINT "pc5_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a0_locales" ADD CONSTRAINT "pc5_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a1" ADD CONSTRAINT "pc5_a1_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc5_a1" ADD CONSTRAINT "pc5_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a1_locales" ADD CONSTRAINT "pc5_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a2" ADD CONSTRAINT "pc5_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a2_locales" ADD CONSTRAINT "pc5_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a3" ADD CONSTRAINT "pc5_a3_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc5_a3" ADD CONSTRAINT "pc5_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a3_locales" ADD CONSTRAINT "pc5_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a4" ADD CONSTRAINT "pc5_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5_a4_locales" ADD CONSTRAINT "pc5_a4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc5" ADD CONSTRAINT "pc5_office_image_id_media_id_fk" FOREIGN KEY ("office_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc5" ADD CONSTRAINT "pc5_shared_images_background_id_media_id_fk" FOREIGN KEY ("shared_images_background_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc5" ADD CONSTRAINT "pc5_shared_images_courtyard_id_media_id_fk" FOREIGN KEY ("shared_images_courtyard_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc5_locales" ADD CONSTRAINT "pc5_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a0_v" ADD CONSTRAINT "_pc5_a0_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc5_a0_v" ADD CONSTRAINT "_pc5_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a0_v_locales" ADD CONSTRAINT "_pc5_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a1_v" ADD CONSTRAINT "_pc5_a1_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc5_a1_v" ADD CONSTRAINT "_pc5_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a1_v_locales" ADD CONSTRAINT "_pc5_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a2_v" ADD CONSTRAINT "_pc5_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a2_v_locales" ADD CONSTRAINT "_pc5_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a3_v" ADD CONSTRAINT "_pc5_a3_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc5_a3_v" ADD CONSTRAINT "_pc5_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a3_v_locales" ADD CONSTRAINT "_pc5_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a4_v" ADD CONSTRAINT "_pc5_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_a4_v_locales" ADD CONSTRAINT "_pc5_a4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc5_v" ADD CONSTRAINT "_pc5_v_version_office_image_id_media_id_fk" FOREIGN KEY ("version_office_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc5_v" ADD CONSTRAINT "_pc5_v_version_shared_images_background_id_media_id_fk" FOREIGN KEY ("version_shared_images_background_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc5_v" ADD CONSTRAINT "_pc5_v_version_shared_images_courtyard_id_media_id_fk" FOREIGN KEY ("version_shared_images_courtyard_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc5_v_locales" ADD CONSTRAINT "_pc5_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a0" ADD CONSTRAINT "pc6_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a0_locales" ADD CONSTRAINT "pc6_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a1" ADD CONSTRAINT "pc6_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a1_locales" ADD CONSTRAINT "pc6_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a2" ADD CONSTRAINT "pc6_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a2_locales" ADD CONSTRAINT "pc6_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a3" ADD CONSTRAINT "pc6_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a3_locales" ADD CONSTRAINT "pc6_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a4" ADD CONSTRAINT "pc6_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a4_locales" ADD CONSTRAINT "pc6_a4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a5" ADD CONSTRAINT "pc6_a5_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a5_locales" ADD CONSTRAINT "pc6_a5_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6_a5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a6" ADD CONSTRAINT "pc6_a6_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6_a6_locales" ADD CONSTRAINT "pc6_a6_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6_a6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc6" ADD CONSTRAINT "pc6_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc6" ADD CONSTRAINT "pc6_features_customized_image_id_media_id_fk" FOREIGN KEY ("features_customized_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc6" ADD CONSTRAINT "pc6_features_duration_image_id_media_id_fk" FOREIGN KEY ("features_duration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc6" ADD CONSTRAINT "pc6_redesign_hero_image_id_media_id_fk" FOREIGN KEY ("redesign_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc6_locales" ADD CONSTRAINT "pc6_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a0_v" ADD CONSTRAINT "_pc6_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a0_v_locales" ADD CONSTRAINT "_pc6_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a1_v" ADD CONSTRAINT "_pc6_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a1_v_locales" ADD CONSTRAINT "_pc6_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a2_v" ADD CONSTRAINT "_pc6_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a2_v_locales" ADD CONSTRAINT "_pc6_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a3_v" ADD CONSTRAINT "_pc6_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a3_v_locales" ADD CONSTRAINT "_pc6_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a4_v" ADD CONSTRAINT "_pc6_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a4_v_locales" ADD CONSTRAINT "_pc6_a4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a5_v" ADD CONSTRAINT "_pc6_a5_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a5_v_locales" ADD CONSTRAINT "_pc6_a5_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_a5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a6_v" ADD CONSTRAINT "_pc6_a6_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_a6_v_locales" ADD CONSTRAINT "_pc6_a6_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_a6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc6_v" ADD CONSTRAINT "_pc6_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc6_v" ADD CONSTRAINT "_pc6_v_version_features_customized_image_id_media_id_fk" FOREIGN KEY ("version_features_customized_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc6_v" ADD CONSTRAINT "_pc6_v_version_features_duration_image_id_media_id_fk" FOREIGN KEY ("version_features_duration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc6_v" ADD CONSTRAINT "_pc6_v_version_redesign_hero_image_id_media_id_fk" FOREIGN KEY ("version_redesign_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc6_v_locales" ADD CONSTRAINT "_pc6_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7_a0" ADD CONSTRAINT "pc7_a0_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc7_a0" ADD CONSTRAINT "pc7_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7_a0_locales" ADD CONSTRAINT "pc7_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7_a1" ADD CONSTRAINT "pc7_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7_a1_locales" ADD CONSTRAINT "pc7_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7_a2" ADD CONSTRAINT "pc7_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7_a2_locales" ADD CONSTRAINT "pc7_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7_a3" ADD CONSTRAINT "pc7_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7_a3_locales" ADD CONSTRAINT "pc7_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc7" ADD CONSTRAINT "pc7_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc7" ADD CONSTRAINT "pc7_assets_maintenance_image_id_media_id_fk" FOREIGN KEY ("assets_maintenance_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc7" ADD CONSTRAINT "pc7_assets_tenancy_image_id_media_id_fk" FOREIGN KEY ("assets_tenancy_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc7" ADD CONSTRAINT "pc7_assets_tailored_image_id_media_id_fk" FOREIGN KEY ("assets_tailored_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc7_locales" ADD CONSTRAINT "pc7_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_a0_v" ADD CONSTRAINT "_pc7_a0_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc7_a0_v" ADD CONSTRAINT "_pc7_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_a0_v_locales" ADD CONSTRAINT "_pc7_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_a1_v" ADD CONSTRAINT "_pc7_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_a1_v_locales" ADD CONSTRAINT "_pc7_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_a2_v" ADD CONSTRAINT "_pc7_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_a2_v_locales" ADD CONSTRAINT "_pc7_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_a3_v" ADD CONSTRAINT "_pc7_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_a3_v_locales" ADD CONSTRAINT "_pc7_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc7_v" ADD CONSTRAINT "_pc7_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc7_v" ADD CONSTRAINT "_pc7_v_version_assets_maintenance_image_id_media_id_fk" FOREIGN KEY ("version_assets_maintenance_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc7_v" ADD CONSTRAINT "_pc7_v_version_assets_tenancy_image_id_media_id_fk" FOREIGN KEY ("version_assets_tenancy_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc7_v" ADD CONSTRAINT "_pc7_v_version_assets_tailored_image_id_media_id_fk" FOREIGN KEY ("version_assets_tailored_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc7_v_locales" ADD CONSTRAINT "_pc7_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc7_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc8_locales" ADD CONSTRAINT "pc8_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc8"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc8_v_locales" ADD CONSTRAINT "_pc8_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc8_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a0" ADD CONSTRAINT "pc9_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a0_locales" ADD CONSTRAINT "pc9_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a1" ADD CONSTRAINT "pc9_a1_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc9_a1" ADD CONSTRAINT "pc9_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a1_locales" ADD CONSTRAINT "pc9_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a2" ADD CONSTRAINT "pc9_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a2_locales" ADD CONSTRAINT "pc9_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a3" ADD CONSTRAINT "pc9_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a3_locales" ADD CONSTRAINT "pc9_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a4" ADD CONSTRAINT "pc9_a4_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc9_a4" ADD CONSTRAINT "pc9_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a4_locales" ADD CONSTRAINT "pc9_a4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a6" ADD CONSTRAINT "pc9_a6_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a6_locales" ADD CONSTRAINT "pc9_a6_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a5" ADD CONSTRAINT "pc9_a5_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc9_a5" ADD CONSTRAINT "pc9_a5_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a5_locales" ADD CONSTRAINT "pc9_a5_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a7" ADD CONSTRAINT "pc9_a7_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a7_locales" ADD CONSTRAINT "pc9_a7_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a9" ADD CONSTRAINT "pc9_a9_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a8"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a9_locales" ADD CONSTRAINT "pc9_a9_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a8" ADD CONSTRAINT "pc9_a8_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc9_a8" ADD CONSTRAINT "pc9_a8_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9_a8_locales" ADD CONSTRAINT "pc9_a8_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9_a8"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc9" ADD CONSTRAINT "pc9_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc9_locales" ADD CONSTRAINT "pc9_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a0_v" ADD CONSTRAINT "_pc9_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a0_v_locales" ADD CONSTRAINT "_pc9_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a1_v" ADD CONSTRAINT "_pc9_a1_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc9_a1_v" ADD CONSTRAINT "_pc9_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a1_v_locales" ADD CONSTRAINT "_pc9_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a2_v" ADD CONSTRAINT "_pc9_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a2_v_locales" ADD CONSTRAINT "_pc9_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a3_v" ADD CONSTRAINT "_pc9_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a3_v_locales" ADD CONSTRAINT "_pc9_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a4_v" ADD CONSTRAINT "_pc9_a4_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc9_a4_v" ADD CONSTRAINT "_pc9_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a4_v_locales" ADD CONSTRAINT "_pc9_a4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a6_v" ADD CONSTRAINT "_pc9_a6_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a6_v_locales" ADD CONSTRAINT "_pc9_a6_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a5_v" ADD CONSTRAINT "_pc9_a5_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc9_a5_v" ADD CONSTRAINT "_pc9_a5_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a5_v_locales" ADD CONSTRAINT "_pc9_a5_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a7_v" ADD CONSTRAINT "_pc9_a7_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a7_v_locales" ADD CONSTRAINT "_pc9_a7_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a7_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a9_v" ADD CONSTRAINT "_pc9_a9_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a8_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a9_v_locales" ADD CONSTRAINT "_pc9_a9_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a8_v" ADD CONSTRAINT "_pc9_a8_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc9_a8_v" ADD CONSTRAINT "_pc9_a8_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_a8_v_locales" ADD CONSTRAINT "_pc9_a8_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_a8_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc9_v" ADD CONSTRAINT "_pc9_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc9_v_locales" ADD CONSTRAINT "_pc9_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc10_locales" ADD CONSTRAINT "pc10_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc10"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc10_v_locales" ADD CONSTRAINT "_pc10_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc10_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a1" ADD CONSTRAINT "pc11_a1_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc11_a1" ADD CONSTRAINT "pc11_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a1_locales" ADD CONSTRAINT "pc11_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a0" ADD CONSTRAINT "pc11_a0_featured_card_image_id_media_id_fk" FOREIGN KEY ("featured_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc11_a0" ADD CONSTRAINT "pc11_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a0_locales" ADD CONSTRAINT "pc11_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a3" ADD CONSTRAINT "pc11_a3_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc11_a3" ADD CONSTRAINT "pc11_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a3_locales" ADD CONSTRAINT "pc11_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a2" ADD CONSTRAINT "pc11_a2_featured_card_image_id_media_id_fk" FOREIGN KEY ("featured_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc11_a2" ADD CONSTRAINT "pc11_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a2_locales" ADD CONSTRAINT "pc11_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a5" ADD CONSTRAINT "pc11_a5_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc11_a5" ADD CONSTRAINT "pc11_a5_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a5_locales" ADD CONSTRAINT "pc11_a5_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11_a5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11_a4" ADD CONSTRAINT "pc11_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc11" ADD CONSTRAINT "pc11_locations_gurugram_image_id_media_id_fk" FOREIGN KEY ("locations_gurugram_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc11" ADD CONSTRAINT "pc11_locations_new_delhi_image_id_media_id_fk" FOREIGN KEY ("locations_new_delhi_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc11" ADD CONSTRAINT "pc11_locations_pune_image_id_media_id_fk" FOREIGN KEY ("locations_pune_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc11_locales" ADD CONSTRAINT "pc11_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc11"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a1_v" ADD CONSTRAINT "_pc11_a1_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc11_a1_v" ADD CONSTRAINT "_pc11_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a1_v_locales" ADD CONSTRAINT "_pc11_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a0_v" ADD CONSTRAINT "_pc11_a0_v_featured_card_image_id_media_id_fk" FOREIGN KEY ("featured_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc11_a0_v" ADD CONSTRAINT "_pc11_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a0_v_locales" ADD CONSTRAINT "_pc11_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a3_v" ADD CONSTRAINT "_pc11_a3_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc11_a3_v" ADD CONSTRAINT "_pc11_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a3_v_locales" ADD CONSTRAINT "_pc11_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a2_v" ADD CONSTRAINT "_pc11_a2_v_featured_card_image_id_media_id_fk" FOREIGN KEY ("featured_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc11_a2_v" ADD CONSTRAINT "_pc11_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a2_v_locales" ADD CONSTRAINT "_pc11_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a5_v" ADD CONSTRAINT "_pc11_a5_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc11_a5_v" ADD CONSTRAINT "_pc11_a5_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a5_v_locales" ADD CONSTRAINT "_pc11_a5_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_a5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_a4_v" ADD CONSTRAINT "_pc11_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc11_v" ADD CONSTRAINT "_pc11_v_version_locations_gurugram_image_id_media_id_fk" FOREIGN KEY ("version_locations_gurugram_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc11_v" ADD CONSTRAINT "_pc11_v_version_locations_new_delhi_image_id_media_id_fk" FOREIGN KEY ("version_locations_new_delhi_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc11_v" ADD CONSTRAINT "_pc11_v_version_locations_pune_image_id_media_id_fk" FOREIGN KEY ("version_locations_pune_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc11_v_locales" ADD CONSTRAINT "_pc11_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc11_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc12_locales" ADD CONSTRAINT "pc12_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc12"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc12_v_locales" ADD CONSTRAINT "_pc12_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc12_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a0" ADD CONSTRAINT "pc13_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a0_locales" ADD CONSTRAINT "pc13_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a1" ADD CONSTRAINT "pc13_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a1_locales" ADD CONSTRAINT "pc13_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a3" ADD CONSTRAINT "pc13_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a3_locales" ADD CONSTRAINT "pc13_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a2" ADD CONSTRAINT "pc13_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a2_locales" ADD CONSTRAINT "pc13_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a4" ADD CONSTRAINT "pc13_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a4_locales" ADD CONSTRAINT "pc13_a4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a5" ADD CONSTRAINT "pc13_a5_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a5_locales" ADD CONSTRAINT "pc13_a5_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a6" ADD CONSTRAINT "pc13_a6_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a6_locales" ADD CONSTRAINT "pc13_a6_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a7" ADD CONSTRAINT "pc13_a7_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc13_a7" ADD CONSTRAINT "pc13_a7_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a7_locales" ADD CONSTRAINT "pc13_a7_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a8" ADD CONSTRAINT "pc13_a8_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a8_locales" ADD CONSTRAINT "pc13_a8_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a8"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a9" ADD CONSTRAINT "pc13_a9_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a9_locales" ADD CONSTRAINT "pc13_a9_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a10" ADD CONSTRAINT "pc13_a10_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13_a10_locales" ADD CONSTRAINT "pc13_a10_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13_a10"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc13" ADD CONSTRAINT "pc13_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc13" ADD CONSTRAINT "pc13_introduction_image_id_media_id_fk" FOREIGN KEY ("introduction_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc13" ADD CONSTRAINT "pc13_promise_hotels_image_id_media_id_fk" FOREIGN KEY ("promise_hotels_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc13" ADD CONSTRAINT "pc13_promise_apartments_image_id_media_id_fk" FOREIGN KEY ("promise_apartments_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc13" ADD CONSTRAINT "pc13_redesign_history_image_id_media_id_fk" FOREIGN KEY ("redesign_history_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc13_locales" ADD CONSTRAINT "pc13_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc13"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a0_v" ADD CONSTRAINT "_pc13_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a0_v_locales" ADD CONSTRAINT "_pc13_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a1_v" ADD CONSTRAINT "_pc13_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a1_v_locales" ADD CONSTRAINT "_pc13_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a3_v" ADD CONSTRAINT "_pc13_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a3_v_locales" ADD CONSTRAINT "_pc13_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a2_v" ADD CONSTRAINT "_pc13_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a2_v_locales" ADD CONSTRAINT "_pc13_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a4_v" ADD CONSTRAINT "_pc13_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a4_v_locales" ADD CONSTRAINT "_pc13_a4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a5_v" ADD CONSTRAINT "_pc13_a5_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a5_v_locales" ADD CONSTRAINT "_pc13_a5_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a6_v" ADD CONSTRAINT "_pc13_a6_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a6_v_locales" ADD CONSTRAINT "_pc13_a6_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a7_v" ADD CONSTRAINT "_pc13_a7_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc13_a7_v" ADD CONSTRAINT "_pc13_a7_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a7_v_locales" ADD CONSTRAINT "_pc13_a7_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a7_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a8_v" ADD CONSTRAINT "_pc13_a8_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a8_v_locales" ADD CONSTRAINT "_pc13_a8_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a8_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a9_v" ADD CONSTRAINT "_pc13_a9_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a9_v_locales" ADD CONSTRAINT "_pc13_a9_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a9_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a10_v" ADD CONSTRAINT "_pc13_a10_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_a10_v_locales" ADD CONSTRAINT "_pc13_a10_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_a10_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc13_v" ADD CONSTRAINT "_pc13_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc13_v" ADD CONSTRAINT "_pc13_v_version_introduction_image_id_media_id_fk" FOREIGN KEY ("version_introduction_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc13_v" ADD CONSTRAINT "_pc13_v_version_promise_hotels_image_id_media_id_fk" FOREIGN KEY ("version_promise_hotels_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc13_v" ADD CONSTRAINT "_pc13_v_version_promise_apartments_image_id_media_id_fk" FOREIGN KEY ("version_promise_apartments_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc13_v" ADD CONSTRAINT "_pc13_v_version_redesign_history_image_id_media_id_fk" FOREIGN KEY ("version_redesign_history_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc13_v_locales" ADD CONSTRAINT "_pc13_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc13_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a0" ADD CONSTRAINT "pc14_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a0_locales" ADD CONSTRAINT "pc14_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a1" ADD CONSTRAINT "pc14_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a1_locales" ADD CONSTRAINT "pc14_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a2" ADD CONSTRAINT "pc14_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a2_locales" ADD CONSTRAINT "pc14_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a3" ADD CONSTRAINT "pc14_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a3_locales" ADD CONSTRAINT "pc14_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a4" ADD CONSTRAINT "pc14_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_a4_locales" ADD CONSTRAINT "pc14_a4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc14_locales" ADD CONSTRAINT "pc14_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc14"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a0_v" ADD CONSTRAINT "_pc14_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a0_v_locales" ADD CONSTRAINT "_pc14_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a1_v" ADD CONSTRAINT "_pc14_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a1_v_locales" ADD CONSTRAINT "_pc14_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a2_v" ADD CONSTRAINT "_pc14_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a2_v_locales" ADD CONSTRAINT "_pc14_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a3_v" ADD CONSTRAINT "_pc14_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a3_v_locales" ADD CONSTRAINT "_pc14_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a4_v" ADD CONSTRAINT "_pc14_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_a4_v_locales" ADD CONSTRAINT "_pc14_a4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc14_v_locales" ADD CONSTRAINT "_pc14_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc14_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc15_a0" ADD CONSTRAINT "pc15_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc15"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc15_a0_locales" ADD CONSTRAINT "pc15_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc15_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc15" ADD CONSTRAINT "pc15_thank_you_image_id_media_id_fk" FOREIGN KEY ("thank_you_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc15_locales" ADD CONSTRAINT "pc15_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc15"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc15_a0_v" ADD CONSTRAINT "_pc15_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc15_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc15_a0_v_locales" ADD CONSTRAINT "_pc15_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc15_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc15_v" ADD CONSTRAINT "_pc15_v_version_thank_you_image_id_media_id_fk" FOREIGN KEY ("version_thank_you_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc15_v_locales" ADD CONSTRAINT "_pc15_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc15_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc16_a0" ADD CONSTRAINT "pc16_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc16"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc16_a0_locales" ADD CONSTRAINT "pc16_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc16_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc16_a1" ADD CONSTRAINT "pc16_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc16"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc16_a1_locales" ADD CONSTRAINT "pc16_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc16_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc16_a2" ADD CONSTRAINT "pc16_a2_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc16_a2" ADD CONSTRAINT "pc16_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc16"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc16_a2_locales" ADD CONSTRAINT "pc16_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc16_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc16" ADD CONSTRAINT "pc16_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc16_locales" ADD CONSTRAINT "pc16_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc16"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc16_a0_v" ADD CONSTRAINT "_pc16_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc16_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc16_a0_v_locales" ADD CONSTRAINT "_pc16_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc16_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc16_a1_v" ADD CONSTRAINT "_pc16_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc16_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc16_a1_v_locales" ADD CONSTRAINT "_pc16_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc16_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc16_a2_v" ADD CONSTRAINT "_pc16_a2_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc16_a2_v" ADD CONSTRAINT "_pc16_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc16_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc16_a2_v_locales" ADD CONSTRAINT "_pc16_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc16_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc16_v" ADD CONSTRAINT "_pc16_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc16_v_locales" ADD CONSTRAINT "_pc16_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc16_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a0" ADD CONSTRAINT "pc17_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a0_locales" ADD CONSTRAINT "pc17_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a1" ADD CONSTRAINT "pc17_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a1_locales" ADD CONSTRAINT "pc17_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a2" ADD CONSTRAINT "pc17_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a2_locales" ADD CONSTRAINT "pc17_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a3" ADD CONSTRAINT "pc17_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a3_locales" ADD CONSTRAINT "pc17_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a4" ADD CONSTRAINT "pc17_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a4_locales" ADD CONSTRAINT "pc17_a4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a5" ADD CONSTRAINT "pc17_a5_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a5_locales" ADD CONSTRAINT "pc17_a5_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17_a5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a6" ADD CONSTRAINT "pc17_a6_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_a6_locales" ADD CONSTRAINT "pc17_a6_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17_a6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc17_locales" ADD CONSTRAINT "pc17_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc17"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a0_v" ADD CONSTRAINT "_pc17_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a0_v_locales" ADD CONSTRAINT "_pc17_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a1_v" ADD CONSTRAINT "_pc17_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a1_v_locales" ADD CONSTRAINT "_pc17_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a2_v" ADD CONSTRAINT "_pc17_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a2_v_locales" ADD CONSTRAINT "_pc17_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a3_v" ADD CONSTRAINT "_pc17_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a3_v_locales" ADD CONSTRAINT "_pc17_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a4_v" ADD CONSTRAINT "_pc17_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a4_v_locales" ADD CONSTRAINT "_pc17_a4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a5_v" ADD CONSTRAINT "_pc17_a5_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a5_v_locales" ADD CONSTRAINT "_pc17_a5_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_a5_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a6_v" ADD CONSTRAINT "_pc17_a6_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_a6_v_locales" ADD CONSTRAINT "_pc17_a6_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_a6_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc17_v_locales" ADD CONSTRAINT "_pc17_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc17_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc18_a0" ADD CONSTRAINT "pc18_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc18"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc18_a0_locales" ADD CONSTRAINT "pc18_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc18_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc18_a1" ADD CONSTRAINT "pc18_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc18"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc18_a1_locales" ADD CONSTRAINT "pc18_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc18_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc18_a2" ADD CONSTRAINT "pc18_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc18"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc18_a2_locales" ADD CONSTRAINT "pc18_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc18_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc18" ADD CONSTRAINT "pc18_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc18" ADD CONSTRAINT "pc18_redesign_hero_image_id_media_id_fk" FOREIGN KEY ("redesign_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc18" ADD CONSTRAINT "pc18_redesign_cafe_image_id_media_id_fk" FOREIGN KEY ("redesign_cafe_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc18" ADD CONSTRAINT "pc18_redesign_asagao_image_id_media_id_fk" FOREIGN KEY ("redesign_asagao_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc18_locales" ADD CONSTRAINT "pc18_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc18"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc18_a0_v" ADD CONSTRAINT "_pc18_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc18_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc18_a0_v_locales" ADD CONSTRAINT "_pc18_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc18_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc18_a1_v" ADD CONSTRAINT "_pc18_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc18_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc18_a1_v_locales" ADD CONSTRAINT "_pc18_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc18_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc18_a2_v" ADD CONSTRAINT "_pc18_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc18_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc18_a2_v_locales" ADD CONSTRAINT "_pc18_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc18_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc18_v" ADD CONSTRAINT "_pc18_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc18_v" ADD CONSTRAINT "_pc18_v_version_redesign_hero_image_id_media_id_fk" FOREIGN KEY ("version_redesign_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc18_v" ADD CONSTRAINT "_pc18_v_version_redesign_cafe_image_id_media_id_fk" FOREIGN KEY ("version_redesign_cafe_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc18_v" ADD CONSTRAINT "_pc18_v_version_redesign_asagao_image_id_media_id_fk" FOREIGN KEY ("version_redesign_asagao_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc18_v_locales" ADD CONSTRAINT "_pc18_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc18_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc19_a2" ADD CONSTRAINT "pc19_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc19_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc19_a2_locales" ADD CONSTRAINT "pc19_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc19_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc19_a1" ADD CONSTRAINT "pc19_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc19_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc19_a1_locales" ADD CONSTRAINT "pc19_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc19_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc19_a0" ADD CONSTRAINT "pc19_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc19"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc19_a0_locales" ADD CONSTRAINT "pc19_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc19_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc19" ADD CONSTRAINT "pc19_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc19_locales" ADD CONSTRAINT "pc19_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc19"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc19_a2_v" ADD CONSTRAINT "_pc19_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc19_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc19_a2_v_locales" ADD CONSTRAINT "_pc19_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc19_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc19_a1_v" ADD CONSTRAINT "_pc19_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc19_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc19_a1_v_locales" ADD CONSTRAINT "_pc19_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc19_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc19_a0_v" ADD CONSTRAINT "_pc19_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc19_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc19_a0_v_locales" ADD CONSTRAINT "_pc19_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc19_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc19_v" ADD CONSTRAINT "_pc19_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc19_v_locales" ADD CONSTRAINT "_pc19_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc19_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc20_locales" ADD CONSTRAINT "pc20_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc20"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc20_v_locales" ADD CONSTRAINT "_pc20_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc20_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a1" ADD CONSTRAINT "pc21_a1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a1_locales" ADD CONSTRAINT "pc21_a1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21_a1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a2" ADD CONSTRAINT "pc21_a2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a2_locales" ADD CONSTRAINT "pc21_a2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21_a2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a0" ADD CONSTRAINT "pc21_a0_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc21_a0" ADD CONSTRAINT "pc21_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a0_locales" ADD CONSTRAINT "pc21_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a3" ADD CONSTRAINT "pc21_a3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a3_locales" ADD CONSTRAINT "pc21_a3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21_a3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a4" ADD CONSTRAINT "pc21_a4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21_a4_locales" ADD CONSTRAINT "pc21_a4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21_a4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc21" ADD CONSTRAINT "pc21_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc21" ADD CONSTRAINT "pc21_menu_image_id_media_id_fk" FOREIGN KEY ("menu_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pc21_locales" ADD CONSTRAINT "pc21_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc21"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a1_v" ADD CONSTRAINT "_pc21_a1_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a1_v_locales" ADD CONSTRAINT "_pc21_a1_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_a1_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a2_v" ADD CONSTRAINT "_pc21_a2_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a2_v_locales" ADD CONSTRAINT "_pc21_a2_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_a2_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a0_v" ADD CONSTRAINT "_pc21_a0_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc21_a0_v" ADD CONSTRAINT "_pc21_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a0_v_locales" ADD CONSTRAINT "_pc21_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a3_v" ADD CONSTRAINT "_pc21_a3_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a3_v_locales" ADD CONSTRAINT "_pc21_a3_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_a3_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a4_v" ADD CONSTRAINT "_pc21_a4_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_a4_v_locales" ADD CONSTRAINT "_pc21_a4_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_a4_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc21_v" ADD CONSTRAINT "_pc21_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc21_v" ADD CONSTRAINT "_pc21_v_version_menu_image_id_media_id_fk" FOREIGN KEY ("version_menu_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pc21_v_locales" ADD CONSTRAINT "_pc21_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc21_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc22_a0" ADD CONSTRAINT "pc22_a0_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc22"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc22_a0_locales" ADD CONSTRAINT "pc22_a0_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc22_a0"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc22_locales" ADD CONSTRAINT "pc22_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc22"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc22_a0_v" ADD CONSTRAINT "_pc22_a0_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc22_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc22_a0_v_locales" ADD CONSTRAINT "_pc22_a0_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc22_a0_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc22_v_locales" ADD CONSTRAINT "_pc22_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc22_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pc23_locales" ADD CONSTRAINT "pc23_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pc23"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pc23_v_locales" ADD CONSTRAINT "_pc23_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pc23_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pc0_a0_order_idx" ON "pc0_a0" USING btree ("_order");
  CREATE INDEX "pc0_a0_parent_id_idx" ON "pc0_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc0_a0_locales_locale_parent_id_unique" ON "pc0_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc0_a2_order_idx" ON "pc0_a2" USING btree ("_order");
  CREATE INDEX "pc0_a2_parent_id_idx" ON "pc0_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc0_a2_locales_locale_parent_id_unique" ON "pc0_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc0_a1_order_idx" ON "pc0_a1" USING btree ("_order");
  CREATE INDEX "pc0_a1_parent_id_idx" ON "pc0_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc0_a1_locales_locale_parent_id_unique" ON "pc0_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc0_hero_hero_image_idx" ON "pc0" USING btree ("hero_image_id");
  CREATE INDEX "pc0__status_idx" ON "pc0" USING btree ("_status");
  CREATE UNIQUE INDEX "pc0_locales_locale_parent_id_unique" ON "pc0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc0_a0_v_order_idx" ON "_pc0_a0_v" USING btree ("_order");
  CREATE INDEX "_pc0_a0_v_parent_id_idx" ON "_pc0_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc0_a0_v_locales_locale_parent_id_unique" ON "_pc0_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc0_a2_v_order_idx" ON "_pc0_a2_v" USING btree ("_order");
  CREATE INDEX "_pc0_a2_v_parent_id_idx" ON "_pc0_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc0_a2_v_locales_locale_parent_id_unique" ON "_pc0_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc0_a1_v_order_idx" ON "_pc0_a1_v" USING btree ("_order");
  CREATE INDEX "_pc0_a1_v_parent_id_idx" ON "_pc0_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc0_a1_v_locales_locale_parent_id_unique" ON "_pc0_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc0_v_version_hero_version_hero_image_idx" ON "_pc0_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc0_v_version_version__status_idx" ON "_pc0_v" USING btree ("version__status");
  CREATE INDEX "_pc0_v_created_at_idx" ON "_pc0_v" USING btree ("created_at");
  CREATE INDEX "_pc0_v_updated_at_idx" ON "_pc0_v" USING btree ("updated_at");
  CREATE INDEX "_pc0_v_snapshot_idx" ON "_pc0_v" USING btree ("snapshot");
  CREATE INDEX "_pc0_v_published_locale_idx" ON "_pc0_v" USING btree ("published_locale");
  CREATE INDEX "_pc0_v_latest_idx" ON "_pc0_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc0_v_locales_locale_parent_id_unique" ON "_pc0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_a0_order_idx" ON "pc1_a0" USING btree ("_order");
  CREATE INDEX "pc1_a0_parent_id_idx" ON "pc1_a0" USING btree ("_parent_id");
  CREATE INDEX "pc1_a0_image_idx" ON "pc1_a0" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc1_a0_locales_locale_parent_id_unique" ON "pc1_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_a1_order_idx" ON "pc1_a1" USING btree ("_order");
  CREATE INDEX "pc1_a1_parent_id_idx" ON "pc1_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc1_a1_locales_locale_parent_id_unique" ON "pc1_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_a2_order_idx" ON "pc1_a2" USING btree ("_order");
  CREATE INDEX "pc1_a2_parent_id_idx" ON "pc1_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc1_a2_locales_locale_parent_id_unique" ON "pc1_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_a3_order_idx" ON "pc1_a3" USING btree ("_order");
  CREATE INDEX "pc1_a3_parent_id_idx" ON "pc1_a3" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc1_a3_locales_locale_parent_id_unique" ON "pc1_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_a4_order_idx" ON "pc1_a4" USING btree ("_order");
  CREATE INDEX "pc1_a4_parent_id_idx" ON "pc1_a4" USING btree ("_parent_id");
  CREATE INDEX "pc1_a4_icon_idx" ON "pc1_a4" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pc1_a4_locales_locale_parent_id_unique" ON "pc1_a4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_a5_order_idx" ON "pc1_a5" USING btree ("_order");
  CREATE INDEX "pc1_a5_parent_id_idx" ON "pc1_a5" USING btree ("_parent_id");
  CREATE INDEX "pc1_a5_icon_idx" ON "pc1_a5" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pc1_a5_locales_locale_parent_id_unique" ON "pc1_a5_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_a7_order_idx" ON "pc1_a7" USING btree ("_order");
  CREATE INDEX "pc1_a7_parent_id_idx" ON "pc1_a7" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc1_a7_locales_locale_parent_id_unique" ON "pc1_a7_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_a6_order_idx" ON "pc1_a6" USING btree ("_order");
  CREATE INDEX "pc1_a6_parent_id_idx" ON "pc1_a6" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc1_a6_locales_locale_parent_id_unique" ON "pc1_a6_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc1_introduction_introduction_image_idx" ON "pc1" USING btree ("introduction_image_id");
  CREATE INDEX "pc1_stay_overview_business_stay_overview_business_image_idx" ON "pc1" USING btree ("stay_overview_business_image_id");
  CREATE INDEX "pc1_stay_overview_apartments_stay_overview_apartments_im_idx" ON "pc1" USING btree ("stay_overview_apartments_image_id");
  CREATE INDEX "pc1__status_idx" ON "pc1" USING btree ("_status");
  CREATE UNIQUE INDEX "pc1_locales_locale_parent_id_unique" ON "pc1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_a0_v_order_idx" ON "_pc1_a0_v" USING btree ("_order");
  CREATE INDEX "_pc1_a0_v_parent_id_idx" ON "_pc1_a0_v" USING btree ("_parent_id");
  CREATE INDEX "_pc1_a0_v_image_idx" ON "_pc1_a0_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc1_a0_v_locales_locale_parent_id_unique" ON "_pc1_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_a1_v_order_idx" ON "_pc1_a1_v" USING btree ("_order");
  CREATE INDEX "_pc1_a1_v_parent_id_idx" ON "_pc1_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc1_a1_v_locales_locale_parent_id_unique" ON "_pc1_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_a2_v_order_idx" ON "_pc1_a2_v" USING btree ("_order");
  CREATE INDEX "_pc1_a2_v_parent_id_idx" ON "_pc1_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc1_a2_v_locales_locale_parent_id_unique" ON "_pc1_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_a3_v_order_idx" ON "_pc1_a3_v" USING btree ("_order");
  CREATE INDEX "_pc1_a3_v_parent_id_idx" ON "_pc1_a3_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc1_a3_v_locales_locale_parent_id_unique" ON "_pc1_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_a4_v_order_idx" ON "_pc1_a4_v" USING btree ("_order");
  CREATE INDEX "_pc1_a4_v_parent_id_idx" ON "_pc1_a4_v" USING btree ("_parent_id");
  CREATE INDEX "_pc1_a4_v_icon_idx" ON "_pc1_a4_v" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pc1_a4_v_locales_locale_parent_id_unique" ON "_pc1_a4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_a5_v_order_idx" ON "_pc1_a5_v" USING btree ("_order");
  CREATE INDEX "_pc1_a5_v_parent_id_idx" ON "_pc1_a5_v" USING btree ("_parent_id");
  CREATE INDEX "_pc1_a5_v_icon_idx" ON "_pc1_a5_v" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pc1_a5_v_locales_locale_parent_id_unique" ON "_pc1_a5_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_a7_v_order_idx" ON "_pc1_a7_v" USING btree ("_order");
  CREATE INDEX "_pc1_a7_v_parent_id_idx" ON "_pc1_a7_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc1_a7_v_locales_locale_parent_id_unique" ON "_pc1_a7_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_a6_v_order_idx" ON "_pc1_a6_v" USING btree ("_order");
  CREATE INDEX "_pc1_a6_v_parent_id_idx" ON "_pc1_a6_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc1_a6_v_locales_locale_parent_id_unique" ON "_pc1_a6_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc1_v_version_introduction_version_introduction_image_idx" ON "_pc1_v" USING btree ("version_introduction_image_id");
  CREATE INDEX "_pc1_v_version_stay_overview_business_version_stay_overv_idx" ON "_pc1_v" USING btree ("version_stay_overview_business_image_id");
  CREATE INDEX "_pc1_v_version_stay_overview_apartments_version_stay_ove_idx" ON "_pc1_v" USING btree ("version_stay_overview_apartments_image_id");
  CREATE INDEX "_pc1_v_version_version__status_idx" ON "_pc1_v" USING btree ("version__status");
  CREATE INDEX "_pc1_v_created_at_idx" ON "_pc1_v" USING btree ("created_at");
  CREATE INDEX "_pc1_v_updated_at_idx" ON "_pc1_v" USING btree ("updated_at");
  CREATE INDEX "_pc1_v_snapshot_idx" ON "_pc1_v" USING btree ("snapshot");
  CREATE INDEX "_pc1_v_published_locale_idx" ON "_pc1_v" USING btree ("published_locale");
  CREATE INDEX "_pc1_v_latest_idx" ON "_pc1_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc1_v_locales_locale_parent_id_unique" ON "_pc1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc2__status_idx" ON "pc2" USING btree ("_status");
  CREATE UNIQUE INDEX "pc2_locales_locale_parent_id_unique" ON "pc2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc2_v_version_version__status_idx" ON "_pc2_v" USING btree ("version__status");
  CREATE INDEX "_pc2_v_created_at_idx" ON "_pc2_v" USING btree ("created_at");
  CREATE INDEX "_pc2_v_updated_at_idx" ON "_pc2_v" USING btree ("updated_at");
  CREATE INDEX "_pc2_v_snapshot_idx" ON "_pc2_v" USING btree ("snapshot");
  CREATE INDEX "_pc2_v_published_locale_idx" ON "_pc2_v" USING btree ("published_locale");
  CREATE INDEX "_pc2_v_latest_idx" ON "_pc2_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc2_v_locales_locale_parent_id_unique" ON "_pc2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc3_hero_hero_image_idx" ON "pc3" USING btree ("hero_image_id");
  CREATE INDEX "pc3__status_idx" ON "pc3" USING btree ("_status");
  CREATE UNIQUE INDEX "pc3_locales_locale_parent_id_unique" ON "pc3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc3_v_version_hero_version_hero_image_idx" ON "_pc3_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc3_v_version_version__status_idx" ON "_pc3_v" USING btree ("version__status");
  CREATE INDEX "_pc3_v_created_at_idx" ON "_pc3_v" USING btree ("created_at");
  CREATE INDEX "_pc3_v_updated_at_idx" ON "_pc3_v" USING btree ("updated_at");
  CREATE INDEX "_pc3_v_snapshot_idx" ON "_pc3_v" USING btree ("snapshot");
  CREATE INDEX "_pc3_v_published_locale_idx" ON "_pc3_v" USING btree ("published_locale");
  CREATE INDEX "_pc3_v_latest_idx" ON "_pc3_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc3_v_locales_locale_parent_id_unique" ON "_pc3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc4_a0_order_idx" ON "pc4_a0" USING btree ("_order");
  CREATE INDEX "pc4_a0_parent_id_idx" ON "pc4_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc4_a0_locales_locale_parent_id_unique" ON "pc4_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc4__status_idx" ON "pc4" USING btree ("_status");
  CREATE UNIQUE INDEX "pc4_locales_locale_parent_id_unique" ON "pc4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc4_a0_v_order_idx" ON "_pc4_a0_v" USING btree ("_order");
  CREATE INDEX "_pc4_a0_v_parent_id_idx" ON "_pc4_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc4_a0_v_locales_locale_parent_id_unique" ON "_pc4_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc4_v_version_version__status_idx" ON "_pc4_v" USING btree ("version__status");
  CREATE INDEX "_pc4_v_created_at_idx" ON "_pc4_v" USING btree ("created_at");
  CREATE INDEX "_pc4_v_updated_at_idx" ON "_pc4_v" USING btree ("updated_at");
  CREATE INDEX "_pc4_v_snapshot_idx" ON "_pc4_v" USING btree ("snapshot");
  CREATE INDEX "_pc4_v_published_locale_idx" ON "_pc4_v" USING btree ("published_locale");
  CREATE INDEX "_pc4_v_latest_idx" ON "_pc4_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc4_v_locales_locale_parent_id_unique" ON "_pc4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc5_a0_order_idx" ON "pc5_a0" USING btree ("_order");
  CREATE INDEX "pc5_a0_parent_id_idx" ON "pc5_a0" USING btree ("_parent_id");
  CREATE INDEX "pc5_a0_image_idx" ON "pc5_a0" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc5_a0_locales_locale_parent_id_unique" ON "pc5_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc5_a1_order_idx" ON "pc5_a1" USING btree ("_order");
  CREATE INDEX "pc5_a1_parent_id_idx" ON "pc5_a1" USING btree ("_parent_id");
  CREATE INDEX "pc5_a1_image_idx" ON "pc5_a1" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc5_a1_locales_locale_parent_id_unique" ON "pc5_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc5_a2_order_idx" ON "pc5_a2" USING btree ("_order");
  CREATE INDEX "pc5_a2_parent_id_idx" ON "pc5_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc5_a2_locales_locale_parent_id_unique" ON "pc5_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc5_a3_order_idx" ON "pc5_a3" USING btree ("_order");
  CREATE INDEX "pc5_a3_parent_id_idx" ON "pc5_a3" USING btree ("_parent_id");
  CREATE INDEX "pc5_a3_image_idx" ON "pc5_a3" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc5_a3_locales_locale_parent_id_unique" ON "pc5_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc5_a4_order_idx" ON "pc5_a4" USING btree ("_order");
  CREATE INDEX "pc5_a4_parent_id_idx" ON "pc5_a4" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc5_a4_locales_locale_parent_id_unique" ON "pc5_a4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc5_office_office_image_idx" ON "pc5" USING btree ("office_image_id");
  CREATE INDEX "pc5_shared_images_shared_images_background_idx" ON "pc5" USING btree ("shared_images_background_id");
  CREATE INDEX "pc5_shared_images_shared_images_courtyard_idx" ON "pc5" USING btree ("shared_images_courtyard_id");
  CREATE INDEX "pc5__status_idx" ON "pc5" USING btree ("_status");
  CREATE UNIQUE INDEX "pc5_locales_locale_parent_id_unique" ON "pc5_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc5_a0_v_order_idx" ON "_pc5_a0_v" USING btree ("_order");
  CREATE INDEX "_pc5_a0_v_parent_id_idx" ON "_pc5_a0_v" USING btree ("_parent_id");
  CREATE INDEX "_pc5_a0_v_image_idx" ON "_pc5_a0_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc5_a0_v_locales_locale_parent_id_unique" ON "_pc5_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc5_a1_v_order_idx" ON "_pc5_a1_v" USING btree ("_order");
  CREATE INDEX "_pc5_a1_v_parent_id_idx" ON "_pc5_a1_v" USING btree ("_parent_id");
  CREATE INDEX "_pc5_a1_v_image_idx" ON "_pc5_a1_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc5_a1_v_locales_locale_parent_id_unique" ON "_pc5_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc5_a2_v_order_idx" ON "_pc5_a2_v" USING btree ("_order");
  CREATE INDEX "_pc5_a2_v_parent_id_idx" ON "_pc5_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc5_a2_v_locales_locale_parent_id_unique" ON "_pc5_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc5_a3_v_order_idx" ON "_pc5_a3_v" USING btree ("_order");
  CREATE INDEX "_pc5_a3_v_parent_id_idx" ON "_pc5_a3_v" USING btree ("_parent_id");
  CREATE INDEX "_pc5_a3_v_image_idx" ON "_pc5_a3_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc5_a3_v_locales_locale_parent_id_unique" ON "_pc5_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc5_a4_v_order_idx" ON "_pc5_a4_v" USING btree ("_order");
  CREATE INDEX "_pc5_a4_v_parent_id_idx" ON "_pc5_a4_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc5_a4_v_locales_locale_parent_id_unique" ON "_pc5_a4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc5_v_version_office_version_office_image_idx" ON "_pc5_v" USING btree ("version_office_image_id");
  CREATE INDEX "_pc5_v_version_shared_images_version_shared_images_backg_idx" ON "_pc5_v" USING btree ("version_shared_images_background_id");
  CREATE INDEX "_pc5_v_version_shared_images_version_shared_images_court_idx" ON "_pc5_v" USING btree ("version_shared_images_courtyard_id");
  CREATE INDEX "_pc5_v_version_version__status_idx" ON "_pc5_v" USING btree ("version__status");
  CREATE INDEX "_pc5_v_created_at_idx" ON "_pc5_v" USING btree ("created_at");
  CREATE INDEX "_pc5_v_updated_at_idx" ON "_pc5_v" USING btree ("updated_at");
  CREATE INDEX "_pc5_v_snapshot_idx" ON "_pc5_v" USING btree ("snapshot");
  CREATE INDEX "_pc5_v_published_locale_idx" ON "_pc5_v" USING btree ("published_locale");
  CREATE INDEX "_pc5_v_latest_idx" ON "_pc5_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc5_v_locales_locale_parent_id_unique" ON "_pc5_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc6_a0_order_idx" ON "pc6_a0" USING btree ("_order");
  CREATE INDEX "pc6_a0_parent_id_idx" ON "pc6_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc6_a0_locales_locale_parent_id_unique" ON "pc6_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc6_a1_order_idx" ON "pc6_a1" USING btree ("_order");
  CREATE INDEX "pc6_a1_parent_id_idx" ON "pc6_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc6_a1_locales_locale_parent_id_unique" ON "pc6_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc6_a2_order_idx" ON "pc6_a2" USING btree ("_order");
  CREATE INDEX "pc6_a2_parent_id_idx" ON "pc6_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc6_a2_locales_locale_parent_id_unique" ON "pc6_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc6_a3_order_idx" ON "pc6_a3" USING btree ("_order");
  CREATE INDEX "pc6_a3_parent_id_idx" ON "pc6_a3" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc6_a3_locales_locale_parent_id_unique" ON "pc6_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc6_a4_order_idx" ON "pc6_a4" USING btree ("_order");
  CREATE INDEX "pc6_a4_parent_id_idx" ON "pc6_a4" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc6_a4_locales_locale_parent_id_unique" ON "pc6_a4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc6_a5_order_idx" ON "pc6_a5" USING btree ("_order");
  CREATE INDEX "pc6_a5_parent_id_idx" ON "pc6_a5" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc6_a5_locales_locale_parent_id_unique" ON "pc6_a5_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc6_a6_order_idx" ON "pc6_a6" USING btree ("_order");
  CREATE INDEX "pc6_a6_parent_id_idx" ON "pc6_a6" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc6_a6_locales_locale_parent_id_unique" ON "pc6_a6_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc6_hero_hero_image_idx" ON "pc6" USING btree ("hero_image_id");
  CREATE INDEX "pc6_features_customized_features_customized_image_idx" ON "pc6" USING btree ("features_customized_image_id");
  CREATE INDEX "pc6_features_duration_features_duration_image_idx" ON "pc6" USING btree ("features_duration_image_id");
  CREATE INDEX "pc6_redesign_hero_redesign_hero_image_idx" ON "pc6" USING btree ("redesign_hero_image_id");
  CREATE INDEX "pc6__status_idx" ON "pc6" USING btree ("_status");
  CREATE UNIQUE INDEX "pc6_locales_locale_parent_id_unique" ON "pc6_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc6_a0_v_order_idx" ON "_pc6_a0_v" USING btree ("_order");
  CREATE INDEX "_pc6_a0_v_parent_id_idx" ON "_pc6_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc6_a0_v_locales_locale_parent_id_unique" ON "_pc6_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc6_a1_v_order_idx" ON "_pc6_a1_v" USING btree ("_order");
  CREATE INDEX "_pc6_a1_v_parent_id_idx" ON "_pc6_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc6_a1_v_locales_locale_parent_id_unique" ON "_pc6_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc6_a2_v_order_idx" ON "_pc6_a2_v" USING btree ("_order");
  CREATE INDEX "_pc6_a2_v_parent_id_idx" ON "_pc6_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc6_a2_v_locales_locale_parent_id_unique" ON "_pc6_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc6_a3_v_order_idx" ON "_pc6_a3_v" USING btree ("_order");
  CREATE INDEX "_pc6_a3_v_parent_id_idx" ON "_pc6_a3_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc6_a3_v_locales_locale_parent_id_unique" ON "_pc6_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc6_a4_v_order_idx" ON "_pc6_a4_v" USING btree ("_order");
  CREATE INDEX "_pc6_a4_v_parent_id_idx" ON "_pc6_a4_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc6_a4_v_locales_locale_parent_id_unique" ON "_pc6_a4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc6_a5_v_order_idx" ON "_pc6_a5_v" USING btree ("_order");
  CREATE INDEX "_pc6_a5_v_parent_id_idx" ON "_pc6_a5_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc6_a5_v_locales_locale_parent_id_unique" ON "_pc6_a5_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc6_a6_v_order_idx" ON "_pc6_a6_v" USING btree ("_order");
  CREATE INDEX "_pc6_a6_v_parent_id_idx" ON "_pc6_a6_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc6_a6_v_locales_locale_parent_id_unique" ON "_pc6_a6_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc6_v_version_hero_version_hero_image_idx" ON "_pc6_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc6_v_version_features_customized_version_features_cust_idx" ON "_pc6_v" USING btree ("version_features_customized_image_id");
  CREATE INDEX "_pc6_v_version_features_duration_version_features_durati_idx" ON "_pc6_v" USING btree ("version_features_duration_image_id");
  CREATE INDEX "_pc6_v_version_redesign_hero_version_redesign_hero_image_idx" ON "_pc6_v" USING btree ("version_redesign_hero_image_id");
  CREATE INDEX "_pc6_v_version_version__status_idx" ON "_pc6_v" USING btree ("version__status");
  CREATE INDEX "_pc6_v_created_at_idx" ON "_pc6_v" USING btree ("created_at");
  CREATE INDEX "_pc6_v_updated_at_idx" ON "_pc6_v" USING btree ("updated_at");
  CREATE INDEX "_pc6_v_snapshot_idx" ON "_pc6_v" USING btree ("snapshot");
  CREATE INDEX "_pc6_v_published_locale_idx" ON "_pc6_v" USING btree ("published_locale");
  CREATE INDEX "_pc6_v_latest_idx" ON "_pc6_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc6_v_locales_locale_parent_id_unique" ON "_pc6_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc7_a0_order_idx" ON "pc7_a0" USING btree ("_order");
  CREATE INDEX "pc7_a0_parent_id_idx" ON "pc7_a0" USING btree ("_parent_id");
  CREATE INDEX "pc7_a0_icon_idx" ON "pc7_a0" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pc7_a0_locales_locale_parent_id_unique" ON "pc7_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc7_a1_order_idx" ON "pc7_a1" USING btree ("_order");
  CREATE INDEX "pc7_a1_parent_id_idx" ON "pc7_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc7_a1_locales_locale_parent_id_unique" ON "pc7_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc7_a2_order_idx" ON "pc7_a2" USING btree ("_order");
  CREATE INDEX "pc7_a2_parent_id_idx" ON "pc7_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc7_a2_locales_locale_parent_id_unique" ON "pc7_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc7_a3_order_idx" ON "pc7_a3" USING btree ("_order");
  CREATE INDEX "pc7_a3_parent_id_idx" ON "pc7_a3" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc7_a3_locales_locale_parent_id_unique" ON "pc7_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc7_hero_hero_image_idx" ON "pc7" USING btree ("hero_image_id");
  CREATE INDEX "pc7_assets_maintenance_assets_maintenance_image_idx" ON "pc7" USING btree ("assets_maintenance_image_id");
  CREATE INDEX "pc7_assets_tenancy_assets_tenancy_image_idx" ON "pc7" USING btree ("assets_tenancy_image_id");
  CREATE INDEX "pc7_assets_tailored_assets_tailored_image_idx" ON "pc7" USING btree ("assets_tailored_image_id");
  CREATE INDEX "pc7__status_idx" ON "pc7" USING btree ("_status");
  CREATE UNIQUE INDEX "pc7_locales_locale_parent_id_unique" ON "pc7_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc7_a0_v_order_idx" ON "_pc7_a0_v" USING btree ("_order");
  CREATE INDEX "_pc7_a0_v_parent_id_idx" ON "_pc7_a0_v" USING btree ("_parent_id");
  CREATE INDEX "_pc7_a0_v_icon_idx" ON "_pc7_a0_v" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pc7_a0_v_locales_locale_parent_id_unique" ON "_pc7_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc7_a1_v_order_idx" ON "_pc7_a1_v" USING btree ("_order");
  CREATE INDEX "_pc7_a1_v_parent_id_idx" ON "_pc7_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc7_a1_v_locales_locale_parent_id_unique" ON "_pc7_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc7_a2_v_order_idx" ON "_pc7_a2_v" USING btree ("_order");
  CREATE INDEX "_pc7_a2_v_parent_id_idx" ON "_pc7_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc7_a2_v_locales_locale_parent_id_unique" ON "_pc7_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc7_a3_v_order_idx" ON "_pc7_a3_v" USING btree ("_order");
  CREATE INDEX "_pc7_a3_v_parent_id_idx" ON "_pc7_a3_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc7_a3_v_locales_locale_parent_id_unique" ON "_pc7_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc7_v_version_hero_version_hero_image_idx" ON "_pc7_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc7_v_version_assets_maintenance_version_assets_mainten_idx" ON "_pc7_v" USING btree ("version_assets_maintenance_image_id");
  CREATE INDEX "_pc7_v_version_assets_tenancy_version_assets_tenancy_ima_idx" ON "_pc7_v" USING btree ("version_assets_tenancy_image_id");
  CREATE INDEX "_pc7_v_version_assets_tailored_version_assets_tailored_i_idx" ON "_pc7_v" USING btree ("version_assets_tailored_image_id");
  CREATE INDEX "_pc7_v_version_version__status_idx" ON "_pc7_v" USING btree ("version__status");
  CREATE INDEX "_pc7_v_created_at_idx" ON "_pc7_v" USING btree ("created_at");
  CREATE INDEX "_pc7_v_updated_at_idx" ON "_pc7_v" USING btree ("updated_at");
  CREATE INDEX "_pc7_v_snapshot_idx" ON "_pc7_v" USING btree ("snapshot");
  CREATE INDEX "_pc7_v_published_locale_idx" ON "_pc7_v" USING btree ("published_locale");
  CREATE INDEX "_pc7_v_latest_idx" ON "_pc7_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc7_v_locales_locale_parent_id_unique" ON "_pc7_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc8__status_idx" ON "pc8" USING btree ("_status");
  CREATE UNIQUE INDEX "pc8_locales_locale_parent_id_unique" ON "pc8_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc8_v_version_version__status_idx" ON "_pc8_v" USING btree ("version__status");
  CREATE INDEX "_pc8_v_created_at_idx" ON "_pc8_v" USING btree ("created_at");
  CREATE INDEX "_pc8_v_updated_at_idx" ON "_pc8_v" USING btree ("updated_at");
  CREATE INDEX "_pc8_v_snapshot_idx" ON "_pc8_v" USING btree ("snapshot");
  CREATE INDEX "_pc8_v_published_locale_idx" ON "_pc8_v" USING btree ("published_locale");
  CREATE INDEX "_pc8_v_latest_idx" ON "_pc8_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc8_v_locales_locale_parent_id_unique" ON "_pc8_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a0_order_idx" ON "pc9_a0" USING btree ("_order");
  CREATE INDEX "pc9_a0_parent_id_idx" ON "pc9_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc9_a0_locales_locale_parent_id_unique" ON "pc9_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a1_order_idx" ON "pc9_a1" USING btree ("_order");
  CREATE INDEX "pc9_a1_parent_id_idx" ON "pc9_a1" USING btree ("_parent_id");
  CREATE INDEX "pc9_a1_image_idx" ON "pc9_a1" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc9_a1_locales_locale_parent_id_unique" ON "pc9_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a2_order_idx" ON "pc9_a2" USING btree ("_order");
  CREATE INDEX "pc9_a2_parent_id_idx" ON "pc9_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc9_a2_locales_locale_parent_id_unique" ON "pc9_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a3_order_idx" ON "pc9_a3" USING btree ("_order");
  CREATE INDEX "pc9_a3_parent_id_idx" ON "pc9_a3" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc9_a3_locales_locale_parent_id_unique" ON "pc9_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a4_order_idx" ON "pc9_a4" USING btree ("_order");
  CREATE INDEX "pc9_a4_parent_id_idx" ON "pc9_a4" USING btree ("_parent_id");
  CREATE INDEX "pc9_a4_image_idx" ON "pc9_a4" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc9_a4_locales_locale_parent_id_unique" ON "pc9_a4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a6_order_idx" ON "pc9_a6" USING btree ("_order");
  CREATE INDEX "pc9_a6_parent_id_idx" ON "pc9_a6" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc9_a6_locales_locale_parent_id_unique" ON "pc9_a6_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a5_order_idx" ON "pc9_a5" USING btree ("_order");
  CREATE INDEX "pc9_a5_parent_id_idx" ON "pc9_a5" USING btree ("_parent_id");
  CREATE INDEX "pc9_a5_image_idx" ON "pc9_a5" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc9_a5_locales_locale_parent_id_unique" ON "pc9_a5_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a7_order_idx" ON "pc9_a7" USING btree ("_order");
  CREATE INDEX "pc9_a7_parent_id_idx" ON "pc9_a7" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc9_a7_locales_locale_parent_id_unique" ON "pc9_a7_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a9_order_idx" ON "pc9_a9" USING btree ("_order");
  CREATE INDEX "pc9_a9_parent_id_idx" ON "pc9_a9" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc9_a9_locales_locale_parent_id_unique" ON "pc9_a9_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_a8_order_idx" ON "pc9_a8" USING btree ("_order");
  CREATE INDEX "pc9_a8_parent_id_idx" ON "pc9_a8" USING btree ("_parent_id");
  CREATE INDEX "pc9_a8_image_idx" ON "pc9_a8" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc9_a8_locales_locale_parent_id_unique" ON "pc9_a8_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc9_hero_hero_image_idx" ON "pc9" USING btree ("hero_image_id");
  CREATE INDEX "pc9__status_idx" ON "pc9" USING btree ("_status");
  CREATE UNIQUE INDEX "pc9_locales_locale_parent_id_unique" ON "pc9_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a0_v_order_idx" ON "_pc9_a0_v" USING btree ("_order");
  CREATE INDEX "_pc9_a0_v_parent_id_idx" ON "_pc9_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc9_a0_v_locales_locale_parent_id_unique" ON "_pc9_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a1_v_order_idx" ON "_pc9_a1_v" USING btree ("_order");
  CREATE INDEX "_pc9_a1_v_parent_id_idx" ON "_pc9_a1_v" USING btree ("_parent_id");
  CREATE INDEX "_pc9_a1_v_image_idx" ON "_pc9_a1_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc9_a1_v_locales_locale_parent_id_unique" ON "_pc9_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a2_v_order_idx" ON "_pc9_a2_v" USING btree ("_order");
  CREATE INDEX "_pc9_a2_v_parent_id_idx" ON "_pc9_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc9_a2_v_locales_locale_parent_id_unique" ON "_pc9_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a3_v_order_idx" ON "_pc9_a3_v" USING btree ("_order");
  CREATE INDEX "_pc9_a3_v_parent_id_idx" ON "_pc9_a3_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc9_a3_v_locales_locale_parent_id_unique" ON "_pc9_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a4_v_order_idx" ON "_pc9_a4_v" USING btree ("_order");
  CREATE INDEX "_pc9_a4_v_parent_id_idx" ON "_pc9_a4_v" USING btree ("_parent_id");
  CREATE INDEX "_pc9_a4_v_image_idx" ON "_pc9_a4_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc9_a4_v_locales_locale_parent_id_unique" ON "_pc9_a4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a6_v_order_idx" ON "_pc9_a6_v" USING btree ("_order");
  CREATE INDEX "_pc9_a6_v_parent_id_idx" ON "_pc9_a6_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc9_a6_v_locales_locale_parent_id_unique" ON "_pc9_a6_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a5_v_order_idx" ON "_pc9_a5_v" USING btree ("_order");
  CREATE INDEX "_pc9_a5_v_parent_id_idx" ON "_pc9_a5_v" USING btree ("_parent_id");
  CREATE INDEX "_pc9_a5_v_image_idx" ON "_pc9_a5_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc9_a5_v_locales_locale_parent_id_unique" ON "_pc9_a5_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a7_v_order_idx" ON "_pc9_a7_v" USING btree ("_order");
  CREATE INDEX "_pc9_a7_v_parent_id_idx" ON "_pc9_a7_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc9_a7_v_locales_locale_parent_id_unique" ON "_pc9_a7_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a9_v_order_idx" ON "_pc9_a9_v" USING btree ("_order");
  CREATE INDEX "_pc9_a9_v_parent_id_idx" ON "_pc9_a9_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc9_a9_v_locales_locale_parent_id_unique" ON "_pc9_a9_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_a8_v_order_idx" ON "_pc9_a8_v" USING btree ("_order");
  CREATE INDEX "_pc9_a8_v_parent_id_idx" ON "_pc9_a8_v" USING btree ("_parent_id");
  CREATE INDEX "_pc9_a8_v_image_idx" ON "_pc9_a8_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc9_a8_v_locales_locale_parent_id_unique" ON "_pc9_a8_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc9_v_version_hero_version_hero_image_idx" ON "_pc9_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc9_v_version_version__status_idx" ON "_pc9_v" USING btree ("version__status");
  CREATE INDEX "_pc9_v_created_at_idx" ON "_pc9_v" USING btree ("created_at");
  CREATE INDEX "_pc9_v_updated_at_idx" ON "_pc9_v" USING btree ("updated_at");
  CREATE INDEX "_pc9_v_snapshot_idx" ON "_pc9_v" USING btree ("snapshot");
  CREATE INDEX "_pc9_v_published_locale_idx" ON "_pc9_v" USING btree ("published_locale");
  CREATE INDEX "_pc9_v_latest_idx" ON "_pc9_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc9_v_locales_locale_parent_id_unique" ON "_pc9_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc10__status_idx" ON "pc10" USING btree ("_status");
  CREATE UNIQUE INDEX "pc10_locales_locale_parent_id_unique" ON "pc10_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc10_v_version_version__status_idx" ON "_pc10_v" USING btree ("version__status");
  CREATE INDEX "_pc10_v_created_at_idx" ON "_pc10_v" USING btree ("created_at");
  CREATE INDEX "_pc10_v_updated_at_idx" ON "_pc10_v" USING btree ("updated_at");
  CREATE INDEX "_pc10_v_snapshot_idx" ON "_pc10_v" USING btree ("snapshot");
  CREATE INDEX "_pc10_v_published_locale_idx" ON "_pc10_v" USING btree ("published_locale");
  CREATE INDEX "_pc10_v_latest_idx" ON "_pc10_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc10_v_locales_locale_parent_id_unique" ON "_pc10_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc11_a1_order_idx" ON "pc11_a1" USING btree ("_order");
  CREATE INDEX "pc11_a1_parent_id_idx" ON "pc11_a1" USING btree ("_parent_id");
  CREATE INDEX "pc11_a1_image_idx" ON "pc11_a1" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc11_a1_locales_locale_parent_id_unique" ON "pc11_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc11_a0_order_idx" ON "pc11_a0" USING btree ("_order");
  CREATE INDEX "pc11_a0_parent_id_idx" ON "pc11_a0" USING btree ("_parent_id");
  CREATE INDEX "pc11_a0_featured_card_featured_card_image_idx" ON "pc11_a0" USING btree ("featured_card_image_id");
  CREATE UNIQUE INDEX "pc11_a0_locales_locale_parent_id_unique" ON "pc11_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc11_a3_order_idx" ON "pc11_a3" USING btree ("_order");
  CREATE INDEX "pc11_a3_parent_id_idx" ON "pc11_a3" USING btree ("_parent_id");
  CREATE INDEX "pc11_a3_image_idx" ON "pc11_a3" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc11_a3_locales_locale_parent_id_unique" ON "pc11_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc11_a2_order_idx" ON "pc11_a2" USING btree ("_order");
  CREATE INDEX "pc11_a2_parent_id_idx" ON "pc11_a2" USING btree ("_parent_id");
  CREATE INDEX "pc11_a2_featured_card_featured_card_image_idx" ON "pc11_a2" USING btree ("featured_card_image_id");
  CREATE UNIQUE INDEX "pc11_a2_locales_locale_parent_id_unique" ON "pc11_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc11_a5_order_idx" ON "pc11_a5" USING btree ("_order");
  CREATE INDEX "pc11_a5_parent_id_idx" ON "pc11_a5" USING btree ("_parent_id");
  CREATE INDEX "pc11_a5_image_idx" ON "pc11_a5" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc11_a5_locales_locale_parent_id_unique" ON "pc11_a5_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc11_a4_order_idx" ON "pc11_a4" USING btree ("_order");
  CREATE INDEX "pc11_a4_parent_id_idx" ON "pc11_a4" USING btree ("_parent_id");
  CREATE INDEX "pc11_locations_gurugram_locations_gurugram_image_idx" ON "pc11" USING btree ("locations_gurugram_image_id");
  CREATE INDEX "pc11_locations_new_delhi_locations_new_delhi_image_idx" ON "pc11" USING btree ("locations_new_delhi_image_id");
  CREATE INDEX "pc11_locations_pune_locations_pune_image_idx" ON "pc11" USING btree ("locations_pune_image_id");
  CREATE INDEX "pc11__status_idx" ON "pc11" USING btree ("_status");
  CREATE UNIQUE INDEX "pc11_locales_locale_parent_id_unique" ON "pc11_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc11_a1_v_order_idx" ON "_pc11_a1_v" USING btree ("_order");
  CREATE INDEX "_pc11_a1_v_parent_id_idx" ON "_pc11_a1_v" USING btree ("_parent_id");
  CREATE INDEX "_pc11_a1_v_image_idx" ON "_pc11_a1_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc11_a1_v_locales_locale_parent_id_unique" ON "_pc11_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc11_a0_v_order_idx" ON "_pc11_a0_v" USING btree ("_order");
  CREATE INDEX "_pc11_a0_v_parent_id_idx" ON "_pc11_a0_v" USING btree ("_parent_id");
  CREATE INDEX "_pc11_a0_v_featured_card_featured_card_image_idx" ON "_pc11_a0_v" USING btree ("featured_card_image_id");
  CREATE UNIQUE INDEX "_pc11_a0_v_locales_locale_parent_id_unique" ON "_pc11_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc11_a3_v_order_idx" ON "_pc11_a3_v" USING btree ("_order");
  CREATE INDEX "_pc11_a3_v_parent_id_idx" ON "_pc11_a3_v" USING btree ("_parent_id");
  CREATE INDEX "_pc11_a3_v_image_idx" ON "_pc11_a3_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc11_a3_v_locales_locale_parent_id_unique" ON "_pc11_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc11_a2_v_order_idx" ON "_pc11_a2_v" USING btree ("_order");
  CREATE INDEX "_pc11_a2_v_parent_id_idx" ON "_pc11_a2_v" USING btree ("_parent_id");
  CREATE INDEX "_pc11_a2_v_featured_card_featured_card_image_idx" ON "_pc11_a2_v" USING btree ("featured_card_image_id");
  CREATE UNIQUE INDEX "_pc11_a2_v_locales_locale_parent_id_unique" ON "_pc11_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc11_a5_v_order_idx" ON "_pc11_a5_v" USING btree ("_order");
  CREATE INDEX "_pc11_a5_v_parent_id_idx" ON "_pc11_a5_v" USING btree ("_parent_id");
  CREATE INDEX "_pc11_a5_v_image_idx" ON "_pc11_a5_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc11_a5_v_locales_locale_parent_id_unique" ON "_pc11_a5_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc11_a4_v_order_idx" ON "_pc11_a4_v" USING btree ("_order");
  CREATE INDEX "_pc11_a4_v_parent_id_idx" ON "_pc11_a4_v" USING btree ("_parent_id");
  CREATE INDEX "_pc11_v_version_locations_gurugram_version_locations_gur_idx" ON "_pc11_v" USING btree ("version_locations_gurugram_image_id");
  CREATE INDEX "_pc11_v_version_locations_new_delhi_version_locations_ne_idx" ON "_pc11_v" USING btree ("version_locations_new_delhi_image_id");
  CREATE INDEX "_pc11_v_version_locations_pune_version_locations_pune_im_idx" ON "_pc11_v" USING btree ("version_locations_pune_image_id");
  CREATE INDEX "_pc11_v_version_version__status_idx" ON "_pc11_v" USING btree ("version__status");
  CREATE INDEX "_pc11_v_created_at_idx" ON "_pc11_v" USING btree ("created_at");
  CREATE INDEX "_pc11_v_updated_at_idx" ON "_pc11_v" USING btree ("updated_at");
  CREATE INDEX "_pc11_v_snapshot_idx" ON "_pc11_v" USING btree ("snapshot");
  CREATE INDEX "_pc11_v_published_locale_idx" ON "_pc11_v" USING btree ("published_locale");
  CREATE INDEX "_pc11_v_latest_idx" ON "_pc11_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc11_v_locales_locale_parent_id_unique" ON "_pc11_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc12__status_idx" ON "pc12" USING btree ("_status");
  CREATE UNIQUE INDEX "pc12_locales_locale_parent_id_unique" ON "pc12_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc12_v_version_version__status_idx" ON "_pc12_v" USING btree ("version__status");
  CREATE INDEX "_pc12_v_created_at_idx" ON "_pc12_v" USING btree ("created_at");
  CREATE INDEX "_pc12_v_updated_at_idx" ON "_pc12_v" USING btree ("updated_at");
  CREATE INDEX "_pc12_v_snapshot_idx" ON "_pc12_v" USING btree ("snapshot");
  CREATE INDEX "_pc12_v_published_locale_idx" ON "_pc12_v" USING btree ("published_locale");
  CREATE INDEX "_pc12_v_latest_idx" ON "_pc12_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc12_v_locales_locale_parent_id_unique" ON "_pc12_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a0_order_idx" ON "pc13_a0" USING btree ("_order");
  CREATE INDEX "pc13_a0_parent_id_idx" ON "pc13_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a0_locales_locale_parent_id_unique" ON "pc13_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a1_order_idx" ON "pc13_a1" USING btree ("_order");
  CREATE INDEX "pc13_a1_parent_id_idx" ON "pc13_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a1_locales_locale_parent_id_unique" ON "pc13_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a3_order_idx" ON "pc13_a3" USING btree ("_order");
  CREATE INDEX "pc13_a3_parent_id_idx" ON "pc13_a3" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a3_locales_locale_parent_id_unique" ON "pc13_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a2_order_idx" ON "pc13_a2" USING btree ("_order");
  CREATE INDEX "pc13_a2_parent_id_idx" ON "pc13_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a2_locales_locale_parent_id_unique" ON "pc13_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a4_order_idx" ON "pc13_a4" USING btree ("_order");
  CREATE INDEX "pc13_a4_parent_id_idx" ON "pc13_a4" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a4_locales_locale_parent_id_unique" ON "pc13_a4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a5_order_idx" ON "pc13_a5" USING btree ("_order");
  CREATE INDEX "pc13_a5_parent_id_idx" ON "pc13_a5" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a5_locales_locale_parent_id_unique" ON "pc13_a5_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a6_order_idx" ON "pc13_a6" USING btree ("_order");
  CREATE INDEX "pc13_a6_parent_id_idx" ON "pc13_a6" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a6_locales_locale_parent_id_unique" ON "pc13_a6_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a7_order_idx" ON "pc13_a7" USING btree ("_order");
  CREATE INDEX "pc13_a7_parent_id_idx" ON "pc13_a7" USING btree ("_parent_id");
  CREATE INDEX "pc13_a7_icon_idx" ON "pc13_a7" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pc13_a7_locales_locale_parent_id_unique" ON "pc13_a7_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a8_order_idx" ON "pc13_a8" USING btree ("_order");
  CREATE INDEX "pc13_a8_parent_id_idx" ON "pc13_a8" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a8_locales_locale_parent_id_unique" ON "pc13_a8_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a9_order_idx" ON "pc13_a9" USING btree ("_order");
  CREATE INDEX "pc13_a9_parent_id_idx" ON "pc13_a9" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a9_locales_locale_parent_id_unique" ON "pc13_a9_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_a10_order_idx" ON "pc13_a10" USING btree ("_order");
  CREATE INDEX "pc13_a10_parent_id_idx" ON "pc13_a10" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc13_a10_locales_locale_parent_id_unique" ON "pc13_a10_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc13_hero_hero_image_idx" ON "pc13" USING btree ("hero_image_id");
  CREATE INDEX "pc13_introduction_introduction_image_idx" ON "pc13" USING btree ("introduction_image_id");
  CREATE INDEX "pc13_promise_hotels_promise_hotels_image_idx" ON "pc13" USING btree ("promise_hotels_image_id");
  CREATE INDEX "pc13_promise_apartments_promise_apartments_image_idx" ON "pc13" USING btree ("promise_apartments_image_id");
  CREATE INDEX "pc13_redesign_redesign_history_image_idx" ON "pc13" USING btree ("redesign_history_image_id");
  CREATE INDEX "pc13__status_idx" ON "pc13" USING btree ("_status");
  CREATE UNIQUE INDEX "pc13_locales_locale_parent_id_unique" ON "pc13_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a0_v_order_idx" ON "_pc13_a0_v" USING btree ("_order");
  CREATE INDEX "_pc13_a0_v_parent_id_idx" ON "_pc13_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a0_v_locales_locale_parent_id_unique" ON "_pc13_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a1_v_order_idx" ON "_pc13_a1_v" USING btree ("_order");
  CREATE INDEX "_pc13_a1_v_parent_id_idx" ON "_pc13_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a1_v_locales_locale_parent_id_unique" ON "_pc13_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a3_v_order_idx" ON "_pc13_a3_v" USING btree ("_order");
  CREATE INDEX "_pc13_a3_v_parent_id_idx" ON "_pc13_a3_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a3_v_locales_locale_parent_id_unique" ON "_pc13_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a2_v_order_idx" ON "_pc13_a2_v" USING btree ("_order");
  CREATE INDEX "_pc13_a2_v_parent_id_idx" ON "_pc13_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a2_v_locales_locale_parent_id_unique" ON "_pc13_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a4_v_order_idx" ON "_pc13_a4_v" USING btree ("_order");
  CREATE INDEX "_pc13_a4_v_parent_id_idx" ON "_pc13_a4_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a4_v_locales_locale_parent_id_unique" ON "_pc13_a4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a5_v_order_idx" ON "_pc13_a5_v" USING btree ("_order");
  CREATE INDEX "_pc13_a5_v_parent_id_idx" ON "_pc13_a5_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a5_v_locales_locale_parent_id_unique" ON "_pc13_a5_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a6_v_order_idx" ON "_pc13_a6_v" USING btree ("_order");
  CREATE INDEX "_pc13_a6_v_parent_id_idx" ON "_pc13_a6_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a6_v_locales_locale_parent_id_unique" ON "_pc13_a6_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a7_v_order_idx" ON "_pc13_a7_v" USING btree ("_order");
  CREATE INDEX "_pc13_a7_v_parent_id_idx" ON "_pc13_a7_v" USING btree ("_parent_id");
  CREATE INDEX "_pc13_a7_v_icon_idx" ON "_pc13_a7_v" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pc13_a7_v_locales_locale_parent_id_unique" ON "_pc13_a7_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a8_v_order_idx" ON "_pc13_a8_v" USING btree ("_order");
  CREATE INDEX "_pc13_a8_v_parent_id_idx" ON "_pc13_a8_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a8_v_locales_locale_parent_id_unique" ON "_pc13_a8_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a9_v_order_idx" ON "_pc13_a9_v" USING btree ("_order");
  CREATE INDEX "_pc13_a9_v_parent_id_idx" ON "_pc13_a9_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a9_v_locales_locale_parent_id_unique" ON "_pc13_a9_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_a10_v_order_idx" ON "_pc13_a10_v" USING btree ("_order");
  CREATE INDEX "_pc13_a10_v_parent_id_idx" ON "_pc13_a10_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc13_a10_v_locales_locale_parent_id_unique" ON "_pc13_a10_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc13_v_version_hero_version_hero_image_idx" ON "_pc13_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc13_v_version_introduction_version_introduction_image_idx" ON "_pc13_v" USING btree ("version_introduction_image_id");
  CREATE INDEX "_pc13_v_version_promise_hotels_version_promise_hotels_im_idx" ON "_pc13_v" USING btree ("version_promise_hotels_image_id");
  CREATE INDEX "_pc13_v_version_promise_apartments_version_promise_apart_idx" ON "_pc13_v" USING btree ("version_promise_apartments_image_id");
  CREATE INDEX "_pc13_v_version_redesign_version_redesign_history_image_idx" ON "_pc13_v" USING btree ("version_redesign_history_image_id");
  CREATE INDEX "_pc13_v_version_version__status_idx" ON "_pc13_v" USING btree ("version__status");
  CREATE INDEX "_pc13_v_created_at_idx" ON "_pc13_v" USING btree ("created_at");
  CREATE INDEX "_pc13_v_updated_at_idx" ON "_pc13_v" USING btree ("updated_at");
  CREATE INDEX "_pc13_v_snapshot_idx" ON "_pc13_v" USING btree ("snapshot");
  CREATE INDEX "_pc13_v_published_locale_idx" ON "_pc13_v" USING btree ("published_locale");
  CREATE INDEX "_pc13_v_latest_idx" ON "_pc13_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc13_v_locales_locale_parent_id_unique" ON "_pc13_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc14_a0_order_idx" ON "pc14_a0" USING btree ("_order");
  CREATE INDEX "pc14_a0_parent_id_idx" ON "pc14_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc14_a0_locales_locale_parent_id_unique" ON "pc14_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc14_a1_order_idx" ON "pc14_a1" USING btree ("_order");
  CREATE INDEX "pc14_a1_parent_id_idx" ON "pc14_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc14_a1_locales_locale_parent_id_unique" ON "pc14_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc14_a2_order_idx" ON "pc14_a2" USING btree ("_order");
  CREATE INDEX "pc14_a2_parent_id_idx" ON "pc14_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc14_a2_locales_locale_parent_id_unique" ON "pc14_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc14_a3_order_idx" ON "pc14_a3" USING btree ("_order");
  CREATE INDEX "pc14_a3_parent_id_idx" ON "pc14_a3" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc14_a3_locales_locale_parent_id_unique" ON "pc14_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc14_a4_order_idx" ON "pc14_a4" USING btree ("_order");
  CREATE INDEX "pc14_a4_parent_id_idx" ON "pc14_a4" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc14_a4_locales_locale_parent_id_unique" ON "pc14_a4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc14__status_idx" ON "pc14" USING btree ("_status");
  CREATE UNIQUE INDEX "pc14_locales_locale_parent_id_unique" ON "pc14_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc14_a0_v_order_idx" ON "_pc14_a0_v" USING btree ("_order");
  CREATE INDEX "_pc14_a0_v_parent_id_idx" ON "_pc14_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc14_a0_v_locales_locale_parent_id_unique" ON "_pc14_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc14_a1_v_order_idx" ON "_pc14_a1_v" USING btree ("_order");
  CREATE INDEX "_pc14_a1_v_parent_id_idx" ON "_pc14_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc14_a1_v_locales_locale_parent_id_unique" ON "_pc14_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc14_a2_v_order_idx" ON "_pc14_a2_v" USING btree ("_order");
  CREATE INDEX "_pc14_a2_v_parent_id_idx" ON "_pc14_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc14_a2_v_locales_locale_parent_id_unique" ON "_pc14_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc14_a3_v_order_idx" ON "_pc14_a3_v" USING btree ("_order");
  CREATE INDEX "_pc14_a3_v_parent_id_idx" ON "_pc14_a3_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc14_a3_v_locales_locale_parent_id_unique" ON "_pc14_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc14_a4_v_order_idx" ON "_pc14_a4_v" USING btree ("_order");
  CREATE INDEX "_pc14_a4_v_parent_id_idx" ON "_pc14_a4_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc14_a4_v_locales_locale_parent_id_unique" ON "_pc14_a4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc14_v_version_version__status_idx" ON "_pc14_v" USING btree ("version__status");
  CREATE INDEX "_pc14_v_created_at_idx" ON "_pc14_v" USING btree ("created_at");
  CREATE INDEX "_pc14_v_updated_at_idx" ON "_pc14_v" USING btree ("updated_at");
  CREATE INDEX "_pc14_v_snapshot_idx" ON "_pc14_v" USING btree ("snapshot");
  CREATE INDEX "_pc14_v_published_locale_idx" ON "_pc14_v" USING btree ("published_locale");
  CREATE INDEX "_pc14_v_latest_idx" ON "_pc14_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc14_v_locales_locale_parent_id_unique" ON "_pc14_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc15_a0_order_idx" ON "pc15_a0" USING btree ("_order");
  CREATE INDEX "pc15_a0_parent_id_idx" ON "pc15_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc15_a0_locales_locale_parent_id_unique" ON "pc15_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc15_thank_you_thank_you_image_idx" ON "pc15" USING btree ("thank_you_image_id");
  CREATE INDEX "pc15__status_idx" ON "pc15" USING btree ("_status");
  CREATE UNIQUE INDEX "pc15_locales_locale_parent_id_unique" ON "pc15_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc15_a0_v_order_idx" ON "_pc15_a0_v" USING btree ("_order");
  CREATE INDEX "_pc15_a0_v_parent_id_idx" ON "_pc15_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc15_a0_v_locales_locale_parent_id_unique" ON "_pc15_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc15_v_version_thank_you_version_thank_you_image_idx" ON "_pc15_v" USING btree ("version_thank_you_image_id");
  CREATE INDEX "_pc15_v_version_version__status_idx" ON "_pc15_v" USING btree ("version__status");
  CREATE INDEX "_pc15_v_created_at_idx" ON "_pc15_v" USING btree ("created_at");
  CREATE INDEX "_pc15_v_updated_at_idx" ON "_pc15_v" USING btree ("updated_at");
  CREATE INDEX "_pc15_v_snapshot_idx" ON "_pc15_v" USING btree ("snapshot");
  CREATE INDEX "_pc15_v_published_locale_idx" ON "_pc15_v" USING btree ("published_locale");
  CREATE INDEX "_pc15_v_latest_idx" ON "_pc15_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc15_v_locales_locale_parent_id_unique" ON "_pc15_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc16_a0_order_idx" ON "pc16_a0" USING btree ("_order");
  CREATE INDEX "pc16_a0_parent_id_idx" ON "pc16_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc16_a0_locales_locale_parent_id_unique" ON "pc16_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc16_a1_order_idx" ON "pc16_a1" USING btree ("_order");
  CREATE INDEX "pc16_a1_parent_id_idx" ON "pc16_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc16_a1_locales_locale_parent_id_unique" ON "pc16_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc16_a2_order_idx" ON "pc16_a2" USING btree ("_order");
  CREATE INDEX "pc16_a2_parent_id_idx" ON "pc16_a2" USING btree ("_parent_id");
  CREATE INDEX "pc16_a2_icon_idx" ON "pc16_a2" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pc16_a2_locales_locale_parent_id_unique" ON "pc16_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc16_hero_hero_image_idx" ON "pc16" USING btree ("hero_image_id");
  CREATE INDEX "pc16__status_idx" ON "pc16" USING btree ("_status");
  CREATE UNIQUE INDEX "pc16_locales_locale_parent_id_unique" ON "pc16_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc16_a0_v_order_idx" ON "_pc16_a0_v" USING btree ("_order");
  CREATE INDEX "_pc16_a0_v_parent_id_idx" ON "_pc16_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc16_a0_v_locales_locale_parent_id_unique" ON "_pc16_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc16_a1_v_order_idx" ON "_pc16_a1_v" USING btree ("_order");
  CREATE INDEX "_pc16_a1_v_parent_id_idx" ON "_pc16_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc16_a1_v_locales_locale_parent_id_unique" ON "_pc16_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc16_a2_v_order_idx" ON "_pc16_a2_v" USING btree ("_order");
  CREATE INDEX "_pc16_a2_v_parent_id_idx" ON "_pc16_a2_v" USING btree ("_parent_id");
  CREATE INDEX "_pc16_a2_v_icon_idx" ON "_pc16_a2_v" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pc16_a2_v_locales_locale_parent_id_unique" ON "_pc16_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc16_v_version_hero_version_hero_image_idx" ON "_pc16_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc16_v_version_version__status_idx" ON "_pc16_v" USING btree ("version__status");
  CREATE INDEX "_pc16_v_created_at_idx" ON "_pc16_v" USING btree ("created_at");
  CREATE INDEX "_pc16_v_updated_at_idx" ON "_pc16_v" USING btree ("updated_at");
  CREATE INDEX "_pc16_v_snapshot_idx" ON "_pc16_v" USING btree ("snapshot");
  CREATE INDEX "_pc16_v_published_locale_idx" ON "_pc16_v" USING btree ("published_locale");
  CREATE INDEX "_pc16_v_latest_idx" ON "_pc16_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc16_v_locales_locale_parent_id_unique" ON "_pc16_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc17_a0_order_idx" ON "pc17_a0" USING btree ("_order");
  CREATE INDEX "pc17_a0_parent_id_idx" ON "pc17_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc17_a0_locales_locale_parent_id_unique" ON "pc17_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc17_a1_order_idx" ON "pc17_a1" USING btree ("_order");
  CREATE INDEX "pc17_a1_parent_id_idx" ON "pc17_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc17_a1_locales_locale_parent_id_unique" ON "pc17_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc17_a2_order_idx" ON "pc17_a2" USING btree ("_order");
  CREATE INDEX "pc17_a2_parent_id_idx" ON "pc17_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc17_a2_locales_locale_parent_id_unique" ON "pc17_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc17_a3_order_idx" ON "pc17_a3" USING btree ("_order");
  CREATE INDEX "pc17_a3_parent_id_idx" ON "pc17_a3" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc17_a3_locales_locale_parent_id_unique" ON "pc17_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc17_a4_order_idx" ON "pc17_a4" USING btree ("_order");
  CREATE INDEX "pc17_a4_parent_id_idx" ON "pc17_a4" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc17_a4_locales_locale_parent_id_unique" ON "pc17_a4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc17_a5_order_idx" ON "pc17_a5" USING btree ("_order");
  CREATE INDEX "pc17_a5_parent_id_idx" ON "pc17_a5" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc17_a5_locales_locale_parent_id_unique" ON "pc17_a5_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc17_a6_order_idx" ON "pc17_a6" USING btree ("_order");
  CREATE INDEX "pc17_a6_parent_id_idx" ON "pc17_a6" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc17_a6_locales_locale_parent_id_unique" ON "pc17_a6_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc17__status_idx" ON "pc17" USING btree ("_status");
  CREATE UNIQUE INDEX "pc17_locales_locale_parent_id_unique" ON "pc17_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc17_a0_v_order_idx" ON "_pc17_a0_v" USING btree ("_order");
  CREATE INDEX "_pc17_a0_v_parent_id_idx" ON "_pc17_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc17_a0_v_locales_locale_parent_id_unique" ON "_pc17_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc17_a1_v_order_idx" ON "_pc17_a1_v" USING btree ("_order");
  CREATE INDEX "_pc17_a1_v_parent_id_idx" ON "_pc17_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc17_a1_v_locales_locale_parent_id_unique" ON "_pc17_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc17_a2_v_order_idx" ON "_pc17_a2_v" USING btree ("_order");
  CREATE INDEX "_pc17_a2_v_parent_id_idx" ON "_pc17_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc17_a2_v_locales_locale_parent_id_unique" ON "_pc17_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc17_a3_v_order_idx" ON "_pc17_a3_v" USING btree ("_order");
  CREATE INDEX "_pc17_a3_v_parent_id_idx" ON "_pc17_a3_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc17_a3_v_locales_locale_parent_id_unique" ON "_pc17_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc17_a4_v_order_idx" ON "_pc17_a4_v" USING btree ("_order");
  CREATE INDEX "_pc17_a4_v_parent_id_idx" ON "_pc17_a4_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc17_a4_v_locales_locale_parent_id_unique" ON "_pc17_a4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc17_a5_v_order_idx" ON "_pc17_a5_v" USING btree ("_order");
  CREATE INDEX "_pc17_a5_v_parent_id_idx" ON "_pc17_a5_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc17_a5_v_locales_locale_parent_id_unique" ON "_pc17_a5_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc17_a6_v_order_idx" ON "_pc17_a6_v" USING btree ("_order");
  CREATE INDEX "_pc17_a6_v_parent_id_idx" ON "_pc17_a6_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc17_a6_v_locales_locale_parent_id_unique" ON "_pc17_a6_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc17_v_version_version__status_idx" ON "_pc17_v" USING btree ("version__status");
  CREATE INDEX "_pc17_v_created_at_idx" ON "_pc17_v" USING btree ("created_at");
  CREATE INDEX "_pc17_v_updated_at_idx" ON "_pc17_v" USING btree ("updated_at");
  CREATE INDEX "_pc17_v_snapshot_idx" ON "_pc17_v" USING btree ("snapshot");
  CREATE INDEX "_pc17_v_published_locale_idx" ON "_pc17_v" USING btree ("published_locale");
  CREATE INDEX "_pc17_v_latest_idx" ON "_pc17_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc17_v_locales_locale_parent_id_unique" ON "_pc17_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc18_a0_order_idx" ON "pc18_a0" USING btree ("_order");
  CREATE INDEX "pc18_a0_parent_id_idx" ON "pc18_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc18_a0_locales_locale_parent_id_unique" ON "pc18_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc18_a1_order_idx" ON "pc18_a1" USING btree ("_order");
  CREATE INDEX "pc18_a1_parent_id_idx" ON "pc18_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc18_a1_locales_locale_parent_id_unique" ON "pc18_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc18_a2_order_idx" ON "pc18_a2" USING btree ("_order");
  CREATE INDEX "pc18_a2_parent_id_idx" ON "pc18_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc18_a2_locales_locale_parent_id_unique" ON "pc18_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc18_hero_hero_image_idx" ON "pc18" USING btree ("hero_image_id");
  CREATE INDEX "pc18_redesign_redesign_hero_image_idx" ON "pc18" USING btree ("redesign_hero_image_id");
  CREATE INDEX "pc18_redesign_redesign_cafe_image_idx" ON "pc18" USING btree ("redesign_cafe_image_id");
  CREATE INDEX "pc18_redesign_redesign_asagao_image_idx" ON "pc18" USING btree ("redesign_asagao_image_id");
  CREATE INDEX "pc18__status_idx" ON "pc18" USING btree ("_status");
  CREATE UNIQUE INDEX "pc18_locales_locale_parent_id_unique" ON "pc18_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc18_a0_v_order_idx" ON "_pc18_a0_v" USING btree ("_order");
  CREATE INDEX "_pc18_a0_v_parent_id_idx" ON "_pc18_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc18_a0_v_locales_locale_parent_id_unique" ON "_pc18_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc18_a1_v_order_idx" ON "_pc18_a1_v" USING btree ("_order");
  CREATE INDEX "_pc18_a1_v_parent_id_idx" ON "_pc18_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc18_a1_v_locales_locale_parent_id_unique" ON "_pc18_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc18_a2_v_order_idx" ON "_pc18_a2_v" USING btree ("_order");
  CREATE INDEX "_pc18_a2_v_parent_id_idx" ON "_pc18_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc18_a2_v_locales_locale_parent_id_unique" ON "_pc18_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc18_v_version_hero_version_hero_image_idx" ON "_pc18_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc18_v_version_redesign_version_redesign_hero_image_idx" ON "_pc18_v" USING btree ("version_redesign_hero_image_id");
  CREATE INDEX "_pc18_v_version_redesign_version_redesign_cafe_image_idx" ON "_pc18_v" USING btree ("version_redesign_cafe_image_id");
  CREATE INDEX "_pc18_v_version_redesign_version_redesign_asagao_image_idx" ON "_pc18_v" USING btree ("version_redesign_asagao_image_id");
  CREATE INDEX "_pc18_v_version_version__status_idx" ON "_pc18_v" USING btree ("version__status");
  CREATE INDEX "_pc18_v_created_at_idx" ON "_pc18_v" USING btree ("created_at");
  CREATE INDEX "_pc18_v_updated_at_idx" ON "_pc18_v" USING btree ("updated_at");
  CREATE INDEX "_pc18_v_snapshot_idx" ON "_pc18_v" USING btree ("snapshot");
  CREATE INDEX "_pc18_v_published_locale_idx" ON "_pc18_v" USING btree ("published_locale");
  CREATE INDEX "_pc18_v_latest_idx" ON "_pc18_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc18_v_locales_locale_parent_id_unique" ON "_pc18_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc19_a2_order_idx" ON "pc19_a2" USING btree ("_order");
  CREATE INDEX "pc19_a2_parent_id_idx" ON "pc19_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc19_a2_locales_locale_parent_id_unique" ON "pc19_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc19_a1_order_idx" ON "pc19_a1" USING btree ("_order");
  CREATE INDEX "pc19_a1_parent_id_idx" ON "pc19_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc19_a1_locales_locale_parent_id_unique" ON "pc19_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc19_a0_order_idx" ON "pc19_a0" USING btree ("_order");
  CREATE INDEX "pc19_a0_parent_id_idx" ON "pc19_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc19_a0_locales_locale_parent_id_unique" ON "pc19_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc19_hero_hero_image_idx" ON "pc19" USING btree ("hero_image_id");
  CREATE INDEX "pc19__status_idx" ON "pc19" USING btree ("_status");
  CREATE UNIQUE INDEX "pc19_locales_locale_parent_id_unique" ON "pc19_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc19_a2_v_order_idx" ON "_pc19_a2_v" USING btree ("_order");
  CREATE INDEX "_pc19_a2_v_parent_id_idx" ON "_pc19_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc19_a2_v_locales_locale_parent_id_unique" ON "_pc19_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc19_a1_v_order_idx" ON "_pc19_a1_v" USING btree ("_order");
  CREATE INDEX "_pc19_a1_v_parent_id_idx" ON "_pc19_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc19_a1_v_locales_locale_parent_id_unique" ON "_pc19_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc19_a0_v_order_idx" ON "_pc19_a0_v" USING btree ("_order");
  CREATE INDEX "_pc19_a0_v_parent_id_idx" ON "_pc19_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc19_a0_v_locales_locale_parent_id_unique" ON "_pc19_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc19_v_version_hero_version_hero_image_idx" ON "_pc19_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc19_v_version_version__status_idx" ON "_pc19_v" USING btree ("version__status");
  CREATE INDEX "_pc19_v_created_at_idx" ON "_pc19_v" USING btree ("created_at");
  CREATE INDEX "_pc19_v_updated_at_idx" ON "_pc19_v" USING btree ("updated_at");
  CREATE INDEX "_pc19_v_snapshot_idx" ON "_pc19_v" USING btree ("snapshot");
  CREATE INDEX "_pc19_v_published_locale_idx" ON "_pc19_v" USING btree ("published_locale");
  CREATE INDEX "_pc19_v_latest_idx" ON "_pc19_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc19_v_locales_locale_parent_id_unique" ON "_pc19_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc20__status_idx" ON "pc20" USING btree ("_status");
  CREATE UNIQUE INDEX "pc20_locales_locale_parent_id_unique" ON "pc20_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc20_v_version_version__status_idx" ON "_pc20_v" USING btree ("version__status");
  CREATE INDEX "_pc20_v_created_at_idx" ON "_pc20_v" USING btree ("created_at");
  CREATE INDEX "_pc20_v_updated_at_idx" ON "_pc20_v" USING btree ("updated_at");
  CREATE INDEX "_pc20_v_snapshot_idx" ON "_pc20_v" USING btree ("snapshot");
  CREATE INDEX "_pc20_v_published_locale_idx" ON "_pc20_v" USING btree ("published_locale");
  CREATE INDEX "_pc20_v_latest_idx" ON "_pc20_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc20_v_locales_locale_parent_id_unique" ON "_pc20_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc21_a1_order_idx" ON "pc21_a1" USING btree ("_order");
  CREATE INDEX "pc21_a1_parent_id_idx" ON "pc21_a1" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc21_a1_locales_locale_parent_id_unique" ON "pc21_a1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc21_a2_order_idx" ON "pc21_a2" USING btree ("_order");
  CREATE INDEX "pc21_a2_parent_id_idx" ON "pc21_a2" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc21_a2_locales_locale_parent_id_unique" ON "pc21_a2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc21_a0_order_idx" ON "pc21_a0" USING btree ("_order");
  CREATE INDEX "pc21_a0_parent_id_idx" ON "pc21_a0" USING btree ("_parent_id");
  CREATE INDEX "pc21_a0_image_idx" ON "pc21_a0" USING btree ("image_id");
  CREATE UNIQUE INDEX "pc21_a0_locales_locale_parent_id_unique" ON "pc21_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc21_a3_order_idx" ON "pc21_a3" USING btree ("_order");
  CREATE INDEX "pc21_a3_parent_id_idx" ON "pc21_a3" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc21_a3_locales_locale_parent_id_unique" ON "pc21_a3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc21_a4_order_idx" ON "pc21_a4" USING btree ("_order");
  CREATE INDEX "pc21_a4_parent_id_idx" ON "pc21_a4" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc21_a4_locales_locale_parent_id_unique" ON "pc21_a4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc21_hero_hero_image_idx" ON "pc21" USING btree ("hero_image_id");
  CREATE INDEX "pc21_menu_menu_image_idx" ON "pc21" USING btree ("menu_image_id");
  CREATE INDEX "pc21__status_idx" ON "pc21" USING btree ("_status");
  CREATE UNIQUE INDEX "pc21_locales_locale_parent_id_unique" ON "pc21_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc21_a1_v_order_idx" ON "_pc21_a1_v" USING btree ("_order");
  CREATE INDEX "_pc21_a1_v_parent_id_idx" ON "_pc21_a1_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc21_a1_v_locales_locale_parent_id_unique" ON "_pc21_a1_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc21_a2_v_order_idx" ON "_pc21_a2_v" USING btree ("_order");
  CREATE INDEX "_pc21_a2_v_parent_id_idx" ON "_pc21_a2_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc21_a2_v_locales_locale_parent_id_unique" ON "_pc21_a2_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc21_a0_v_order_idx" ON "_pc21_a0_v" USING btree ("_order");
  CREATE INDEX "_pc21_a0_v_parent_id_idx" ON "_pc21_a0_v" USING btree ("_parent_id");
  CREATE INDEX "_pc21_a0_v_image_idx" ON "_pc21_a0_v" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pc21_a0_v_locales_locale_parent_id_unique" ON "_pc21_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc21_a3_v_order_idx" ON "_pc21_a3_v" USING btree ("_order");
  CREATE INDEX "_pc21_a3_v_parent_id_idx" ON "_pc21_a3_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc21_a3_v_locales_locale_parent_id_unique" ON "_pc21_a3_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc21_a4_v_order_idx" ON "_pc21_a4_v" USING btree ("_order");
  CREATE INDEX "_pc21_a4_v_parent_id_idx" ON "_pc21_a4_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc21_a4_v_locales_locale_parent_id_unique" ON "_pc21_a4_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc21_v_version_hero_version_hero_image_idx" ON "_pc21_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_pc21_v_version_menu_version_menu_image_idx" ON "_pc21_v" USING btree ("version_menu_image_id");
  CREATE INDEX "_pc21_v_version_version__status_idx" ON "_pc21_v" USING btree ("version__status");
  CREATE INDEX "_pc21_v_created_at_idx" ON "_pc21_v" USING btree ("created_at");
  CREATE INDEX "_pc21_v_updated_at_idx" ON "_pc21_v" USING btree ("updated_at");
  CREATE INDEX "_pc21_v_snapshot_idx" ON "_pc21_v" USING btree ("snapshot");
  CREATE INDEX "_pc21_v_published_locale_idx" ON "_pc21_v" USING btree ("published_locale");
  CREATE INDEX "_pc21_v_latest_idx" ON "_pc21_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc21_v_locales_locale_parent_id_unique" ON "_pc21_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc22_a0_order_idx" ON "pc22_a0" USING btree ("_order");
  CREATE INDEX "pc22_a0_parent_id_idx" ON "pc22_a0" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pc22_a0_locales_locale_parent_id_unique" ON "pc22_a0_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc22__status_idx" ON "pc22" USING btree ("_status");
  CREATE UNIQUE INDEX "pc22_locales_locale_parent_id_unique" ON "pc22_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc22_a0_v_order_idx" ON "_pc22_a0_v" USING btree ("_order");
  CREATE INDEX "_pc22_a0_v_parent_id_idx" ON "_pc22_a0_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pc22_a0_v_locales_locale_parent_id_unique" ON "_pc22_a0_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc22_v_version_version__status_idx" ON "_pc22_v" USING btree ("version__status");
  CREATE INDEX "_pc22_v_created_at_idx" ON "_pc22_v" USING btree ("created_at");
  CREATE INDEX "_pc22_v_updated_at_idx" ON "_pc22_v" USING btree ("updated_at");
  CREATE INDEX "_pc22_v_snapshot_idx" ON "_pc22_v" USING btree ("snapshot");
  CREATE INDEX "_pc22_v_published_locale_idx" ON "_pc22_v" USING btree ("published_locale");
  CREATE INDEX "_pc22_v_latest_idx" ON "_pc22_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc22_v_locales_locale_parent_id_unique" ON "_pc22_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pc23__status_idx" ON "pc23" USING btree ("_status");
  CREATE UNIQUE INDEX "pc23_locales_locale_parent_id_unique" ON "pc23_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pc23_v_version_version__status_idx" ON "_pc23_v" USING btree ("version__status");
  CREATE INDEX "_pc23_v_created_at_idx" ON "_pc23_v" USING btree ("created_at");
  CREATE INDEX "_pc23_v_updated_at_idx" ON "_pc23_v" USING btree ("updated_at");
  CREATE INDEX "_pc23_v_snapshot_idx" ON "_pc23_v" USING btree ("snapshot");
  CREATE INDEX "_pc23_v_published_locale_idx" ON "_pc23_v" USING btree ("published_locale");
  CREATE INDEX "_pc23_v_latest_idx" ON "_pc23_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_pc23_v_locales_locale_parent_id_unique" ON "_pc23_v_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pc0_a0" CASCADE;
  DROP TABLE "pc0_a0_locales" CASCADE;
  DROP TABLE "pc0_a2" CASCADE;
  DROP TABLE "pc0_a2_locales" CASCADE;
  DROP TABLE "pc0_a1" CASCADE;
  DROP TABLE "pc0_a1_locales" CASCADE;
  DROP TABLE "pc0" CASCADE;
  DROP TABLE "pc0_locales" CASCADE;
  DROP TABLE "_pc0_a0_v" CASCADE;
  DROP TABLE "_pc0_a0_v_locales" CASCADE;
  DROP TABLE "_pc0_a2_v" CASCADE;
  DROP TABLE "_pc0_a2_v_locales" CASCADE;
  DROP TABLE "_pc0_a1_v" CASCADE;
  DROP TABLE "_pc0_a1_v_locales" CASCADE;
  DROP TABLE "_pc0_v" CASCADE;
  DROP TABLE "_pc0_v_locales" CASCADE;
  DROP TABLE "pc1_a0" CASCADE;
  DROP TABLE "pc1_a0_locales" CASCADE;
  DROP TABLE "pc1_a1" CASCADE;
  DROP TABLE "pc1_a1_locales" CASCADE;
  DROP TABLE "pc1_a2" CASCADE;
  DROP TABLE "pc1_a2_locales" CASCADE;
  DROP TABLE "pc1_a3" CASCADE;
  DROP TABLE "pc1_a3_locales" CASCADE;
  DROP TABLE "pc1_a4" CASCADE;
  DROP TABLE "pc1_a4_locales" CASCADE;
  DROP TABLE "pc1_a5" CASCADE;
  DROP TABLE "pc1_a5_locales" CASCADE;
  DROP TABLE "pc1_a7" CASCADE;
  DROP TABLE "pc1_a7_locales" CASCADE;
  DROP TABLE "pc1_a6" CASCADE;
  DROP TABLE "pc1_a6_locales" CASCADE;
  DROP TABLE "pc1" CASCADE;
  DROP TABLE "pc1_locales" CASCADE;
  DROP TABLE "_pc1_a0_v" CASCADE;
  DROP TABLE "_pc1_a0_v_locales" CASCADE;
  DROP TABLE "_pc1_a1_v" CASCADE;
  DROP TABLE "_pc1_a1_v_locales" CASCADE;
  DROP TABLE "_pc1_a2_v" CASCADE;
  DROP TABLE "_pc1_a2_v_locales" CASCADE;
  DROP TABLE "_pc1_a3_v" CASCADE;
  DROP TABLE "_pc1_a3_v_locales" CASCADE;
  DROP TABLE "_pc1_a4_v" CASCADE;
  DROP TABLE "_pc1_a4_v_locales" CASCADE;
  DROP TABLE "_pc1_a5_v" CASCADE;
  DROP TABLE "_pc1_a5_v_locales" CASCADE;
  DROP TABLE "_pc1_a7_v" CASCADE;
  DROP TABLE "_pc1_a7_v_locales" CASCADE;
  DROP TABLE "_pc1_a6_v" CASCADE;
  DROP TABLE "_pc1_a6_v_locales" CASCADE;
  DROP TABLE "_pc1_v" CASCADE;
  DROP TABLE "_pc1_v_locales" CASCADE;
  DROP TABLE "pc2" CASCADE;
  DROP TABLE "pc2_locales" CASCADE;
  DROP TABLE "_pc2_v" CASCADE;
  DROP TABLE "_pc2_v_locales" CASCADE;
  DROP TABLE "pc3" CASCADE;
  DROP TABLE "pc3_locales" CASCADE;
  DROP TABLE "_pc3_v" CASCADE;
  DROP TABLE "_pc3_v_locales" CASCADE;
  DROP TABLE "pc4_a0" CASCADE;
  DROP TABLE "pc4_a0_locales" CASCADE;
  DROP TABLE "pc4" CASCADE;
  DROP TABLE "pc4_locales" CASCADE;
  DROP TABLE "_pc4_a0_v" CASCADE;
  DROP TABLE "_pc4_a0_v_locales" CASCADE;
  DROP TABLE "_pc4_v" CASCADE;
  DROP TABLE "_pc4_v_locales" CASCADE;
  DROP TABLE "pc5_a0" CASCADE;
  DROP TABLE "pc5_a0_locales" CASCADE;
  DROP TABLE "pc5_a1" CASCADE;
  DROP TABLE "pc5_a1_locales" CASCADE;
  DROP TABLE "pc5_a2" CASCADE;
  DROP TABLE "pc5_a2_locales" CASCADE;
  DROP TABLE "pc5_a3" CASCADE;
  DROP TABLE "pc5_a3_locales" CASCADE;
  DROP TABLE "pc5_a4" CASCADE;
  DROP TABLE "pc5_a4_locales" CASCADE;
  DROP TABLE "pc5" CASCADE;
  DROP TABLE "pc5_locales" CASCADE;
  DROP TABLE "_pc5_a0_v" CASCADE;
  DROP TABLE "_pc5_a0_v_locales" CASCADE;
  DROP TABLE "_pc5_a1_v" CASCADE;
  DROP TABLE "_pc5_a1_v_locales" CASCADE;
  DROP TABLE "_pc5_a2_v" CASCADE;
  DROP TABLE "_pc5_a2_v_locales" CASCADE;
  DROP TABLE "_pc5_a3_v" CASCADE;
  DROP TABLE "_pc5_a3_v_locales" CASCADE;
  DROP TABLE "_pc5_a4_v" CASCADE;
  DROP TABLE "_pc5_a4_v_locales" CASCADE;
  DROP TABLE "_pc5_v" CASCADE;
  DROP TABLE "_pc5_v_locales" CASCADE;
  DROP TABLE "pc6_a0" CASCADE;
  DROP TABLE "pc6_a0_locales" CASCADE;
  DROP TABLE "pc6_a1" CASCADE;
  DROP TABLE "pc6_a1_locales" CASCADE;
  DROP TABLE "pc6_a2" CASCADE;
  DROP TABLE "pc6_a2_locales" CASCADE;
  DROP TABLE "pc6_a3" CASCADE;
  DROP TABLE "pc6_a3_locales" CASCADE;
  DROP TABLE "pc6_a4" CASCADE;
  DROP TABLE "pc6_a4_locales" CASCADE;
  DROP TABLE "pc6_a5" CASCADE;
  DROP TABLE "pc6_a5_locales" CASCADE;
  DROP TABLE "pc6_a6" CASCADE;
  DROP TABLE "pc6_a6_locales" CASCADE;
  DROP TABLE "pc6" CASCADE;
  DROP TABLE "pc6_locales" CASCADE;
  DROP TABLE "_pc6_a0_v" CASCADE;
  DROP TABLE "_pc6_a0_v_locales" CASCADE;
  DROP TABLE "_pc6_a1_v" CASCADE;
  DROP TABLE "_pc6_a1_v_locales" CASCADE;
  DROP TABLE "_pc6_a2_v" CASCADE;
  DROP TABLE "_pc6_a2_v_locales" CASCADE;
  DROP TABLE "_pc6_a3_v" CASCADE;
  DROP TABLE "_pc6_a3_v_locales" CASCADE;
  DROP TABLE "_pc6_a4_v" CASCADE;
  DROP TABLE "_pc6_a4_v_locales" CASCADE;
  DROP TABLE "_pc6_a5_v" CASCADE;
  DROP TABLE "_pc6_a5_v_locales" CASCADE;
  DROP TABLE "_pc6_a6_v" CASCADE;
  DROP TABLE "_pc6_a6_v_locales" CASCADE;
  DROP TABLE "_pc6_v" CASCADE;
  DROP TABLE "_pc6_v_locales" CASCADE;
  DROP TABLE "pc7_a0" CASCADE;
  DROP TABLE "pc7_a0_locales" CASCADE;
  DROP TABLE "pc7_a1" CASCADE;
  DROP TABLE "pc7_a1_locales" CASCADE;
  DROP TABLE "pc7_a2" CASCADE;
  DROP TABLE "pc7_a2_locales" CASCADE;
  DROP TABLE "pc7_a3" CASCADE;
  DROP TABLE "pc7_a3_locales" CASCADE;
  DROP TABLE "pc7" CASCADE;
  DROP TABLE "pc7_locales" CASCADE;
  DROP TABLE "_pc7_a0_v" CASCADE;
  DROP TABLE "_pc7_a0_v_locales" CASCADE;
  DROP TABLE "_pc7_a1_v" CASCADE;
  DROP TABLE "_pc7_a1_v_locales" CASCADE;
  DROP TABLE "_pc7_a2_v" CASCADE;
  DROP TABLE "_pc7_a2_v_locales" CASCADE;
  DROP TABLE "_pc7_a3_v" CASCADE;
  DROP TABLE "_pc7_a3_v_locales" CASCADE;
  DROP TABLE "_pc7_v" CASCADE;
  DROP TABLE "_pc7_v_locales" CASCADE;
  DROP TABLE "pc8" CASCADE;
  DROP TABLE "pc8_locales" CASCADE;
  DROP TABLE "_pc8_v" CASCADE;
  DROP TABLE "_pc8_v_locales" CASCADE;
  DROP TABLE "pc9_a0" CASCADE;
  DROP TABLE "pc9_a0_locales" CASCADE;
  DROP TABLE "pc9_a1" CASCADE;
  DROP TABLE "pc9_a1_locales" CASCADE;
  DROP TABLE "pc9_a2" CASCADE;
  DROP TABLE "pc9_a2_locales" CASCADE;
  DROP TABLE "pc9_a3" CASCADE;
  DROP TABLE "pc9_a3_locales" CASCADE;
  DROP TABLE "pc9_a4" CASCADE;
  DROP TABLE "pc9_a4_locales" CASCADE;
  DROP TABLE "pc9_a6" CASCADE;
  DROP TABLE "pc9_a6_locales" CASCADE;
  DROP TABLE "pc9_a5" CASCADE;
  DROP TABLE "pc9_a5_locales" CASCADE;
  DROP TABLE "pc9_a7" CASCADE;
  DROP TABLE "pc9_a7_locales" CASCADE;
  DROP TABLE "pc9_a9" CASCADE;
  DROP TABLE "pc9_a9_locales" CASCADE;
  DROP TABLE "pc9_a8" CASCADE;
  DROP TABLE "pc9_a8_locales" CASCADE;
  DROP TABLE "pc9" CASCADE;
  DROP TABLE "pc9_locales" CASCADE;
  DROP TABLE "_pc9_a0_v" CASCADE;
  DROP TABLE "_pc9_a0_v_locales" CASCADE;
  DROP TABLE "_pc9_a1_v" CASCADE;
  DROP TABLE "_pc9_a1_v_locales" CASCADE;
  DROP TABLE "_pc9_a2_v" CASCADE;
  DROP TABLE "_pc9_a2_v_locales" CASCADE;
  DROP TABLE "_pc9_a3_v" CASCADE;
  DROP TABLE "_pc9_a3_v_locales" CASCADE;
  DROP TABLE "_pc9_a4_v" CASCADE;
  DROP TABLE "_pc9_a4_v_locales" CASCADE;
  DROP TABLE "_pc9_a6_v" CASCADE;
  DROP TABLE "_pc9_a6_v_locales" CASCADE;
  DROP TABLE "_pc9_a5_v" CASCADE;
  DROP TABLE "_pc9_a5_v_locales" CASCADE;
  DROP TABLE "_pc9_a7_v" CASCADE;
  DROP TABLE "_pc9_a7_v_locales" CASCADE;
  DROP TABLE "_pc9_a9_v" CASCADE;
  DROP TABLE "_pc9_a9_v_locales" CASCADE;
  DROP TABLE "_pc9_a8_v" CASCADE;
  DROP TABLE "_pc9_a8_v_locales" CASCADE;
  DROP TABLE "_pc9_v" CASCADE;
  DROP TABLE "_pc9_v_locales" CASCADE;
  DROP TABLE "pc10" CASCADE;
  DROP TABLE "pc10_locales" CASCADE;
  DROP TABLE "_pc10_v" CASCADE;
  DROP TABLE "_pc10_v_locales" CASCADE;
  DROP TABLE "pc11_a1" CASCADE;
  DROP TABLE "pc11_a1_locales" CASCADE;
  DROP TABLE "pc11_a0" CASCADE;
  DROP TABLE "pc11_a0_locales" CASCADE;
  DROP TABLE "pc11_a3" CASCADE;
  DROP TABLE "pc11_a3_locales" CASCADE;
  DROP TABLE "pc11_a2" CASCADE;
  DROP TABLE "pc11_a2_locales" CASCADE;
  DROP TABLE "pc11_a5" CASCADE;
  DROP TABLE "pc11_a5_locales" CASCADE;
  DROP TABLE "pc11_a4" CASCADE;
  DROP TABLE "pc11" CASCADE;
  DROP TABLE "pc11_locales" CASCADE;
  DROP TABLE "_pc11_a1_v" CASCADE;
  DROP TABLE "_pc11_a1_v_locales" CASCADE;
  DROP TABLE "_pc11_a0_v" CASCADE;
  DROP TABLE "_pc11_a0_v_locales" CASCADE;
  DROP TABLE "_pc11_a3_v" CASCADE;
  DROP TABLE "_pc11_a3_v_locales" CASCADE;
  DROP TABLE "_pc11_a2_v" CASCADE;
  DROP TABLE "_pc11_a2_v_locales" CASCADE;
  DROP TABLE "_pc11_a5_v" CASCADE;
  DROP TABLE "_pc11_a5_v_locales" CASCADE;
  DROP TABLE "_pc11_a4_v" CASCADE;
  DROP TABLE "_pc11_v" CASCADE;
  DROP TABLE "_pc11_v_locales" CASCADE;
  DROP TABLE "pc12" CASCADE;
  DROP TABLE "pc12_locales" CASCADE;
  DROP TABLE "_pc12_v" CASCADE;
  DROP TABLE "_pc12_v_locales" CASCADE;
  DROP TABLE "pc13_a0" CASCADE;
  DROP TABLE "pc13_a0_locales" CASCADE;
  DROP TABLE "pc13_a1" CASCADE;
  DROP TABLE "pc13_a1_locales" CASCADE;
  DROP TABLE "pc13_a3" CASCADE;
  DROP TABLE "pc13_a3_locales" CASCADE;
  DROP TABLE "pc13_a2" CASCADE;
  DROP TABLE "pc13_a2_locales" CASCADE;
  DROP TABLE "pc13_a4" CASCADE;
  DROP TABLE "pc13_a4_locales" CASCADE;
  DROP TABLE "pc13_a5" CASCADE;
  DROP TABLE "pc13_a5_locales" CASCADE;
  DROP TABLE "pc13_a6" CASCADE;
  DROP TABLE "pc13_a6_locales" CASCADE;
  DROP TABLE "pc13_a7" CASCADE;
  DROP TABLE "pc13_a7_locales" CASCADE;
  DROP TABLE "pc13_a8" CASCADE;
  DROP TABLE "pc13_a8_locales" CASCADE;
  DROP TABLE "pc13_a9" CASCADE;
  DROP TABLE "pc13_a9_locales" CASCADE;
  DROP TABLE "pc13_a10" CASCADE;
  DROP TABLE "pc13_a10_locales" CASCADE;
  DROP TABLE "pc13" CASCADE;
  DROP TABLE "pc13_locales" CASCADE;
  DROP TABLE "_pc13_a0_v" CASCADE;
  DROP TABLE "_pc13_a0_v_locales" CASCADE;
  DROP TABLE "_pc13_a1_v" CASCADE;
  DROP TABLE "_pc13_a1_v_locales" CASCADE;
  DROP TABLE "_pc13_a3_v" CASCADE;
  DROP TABLE "_pc13_a3_v_locales" CASCADE;
  DROP TABLE "_pc13_a2_v" CASCADE;
  DROP TABLE "_pc13_a2_v_locales" CASCADE;
  DROP TABLE "_pc13_a4_v" CASCADE;
  DROP TABLE "_pc13_a4_v_locales" CASCADE;
  DROP TABLE "_pc13_a5_v" CASCADE;
  DROP TABLE "_pc13_a5_v_locales" CASCADE;
  DROP TABLE "_pc13_a6_v" CASCADE;
  DROP TABLE "_pc13_a6_v_locales" CASCADE;
  DROP TABLE "_pc13_a7_v" CASCADE;
  DROP TABLE "_pc13_a7_v_locales" CASCADE;
  DROP TABLE "_pc13_a8_v" CASCADE;
  DROP TABLE "_pc13_a8_v_locales" CASCADE;
  DROP TABLE "_pc13_a9_v" CASCADE;
  DROP TABLE "_pc13_a9_v_locales" CASCADE;
  DROP TABLE "_pc13_a10_v" CASCADE;
  DROP TABLE "_pc13_a10_v_locales" CASCADE;
  DROP TABLE "_pc13_v" CASCADE;
  DROP TABLE "_pc13_v_locales" CASCADE;
  DROP TABLE "pc14_a0" CASCADE;
  DROP TABLE "pc14_a0_locales" CASCADE;
  DROP TABLE "pc14_a1" CASCADE;
  DROP TABLE "pc14_a1_locales" CASCADE;
  DROP TABLE "pc14_a2" CASCADE;
  DROP TABLE "pc14_a2_locales" CASCADE;
  DROP TABLE "pc14_a3" CASCADE;
  DROP TABLE "pc14_a3_locales" CASCADE;
  DROP TABLE "pc14_a4" CASCADE;
  DROP TABLE "pc14_a4_locales" CASCADE;
  DROP TABLE "pc14" CASCADE;
  DROP TABLE "pc14_locales" CASCADE;
  DROP TABLE "_pc14_a0_v" CASCADE;
  DROP TABLE "_pc14_a0_v_locales" CASCADE;
  DROP TABLE "_pc14_a1_v" CASCADE;
  DROP TABLE "_pc14_a1_v_locales" CASCADE;
  DROP TABLE "_pc14_a2_v" CASCADE;
  DROP TABLE "_pc14_a2_v_locales" CASCADE;
  DROP TABLE "_pc14_a3_v" CASCADE;
  DROP TABLE "_pc14_a3_v_locales" CASCADE;
  DROP TABLE "_pc14_a4_v" CASCADE;
  DROP TABLE "_pc14_a4_v_locales" CASCADE;
  DROP TABLE "_pc14_v" CASCADE;
  DROP TABLE "_pc14_v_locales" CASCADE;
  DROP TABLE "pc15_a0" CASCADE;
  DROP TABLE "pc15_a0_locales" CASCADE;
  DROP TABLE "pc15" CASCADE;
  DROP TABLE "pc15_locales" CASCADE;
  DROP TABLE "_pc15_a0_v" CASCADE;
  DROP TABLE "_pc15_a0_v_locales" CASCADE;
  DROP TABLE "_pc15_v" CASCADE;
  DROP TABLE "_pc15_v_locales" CASCADE;
  DROP TABLE "pc16_a0" CASCADE;
  DROP TABLE "pc16_a0_locales" CASCADE;
  DROP TABLE "pc16_a1" CASCADE;
  DROP TABLE "pc16_a1_locales" CASCADE;
  DROP TABLE "pc16_a2" CASCADE;
  DROP TABLE "pc16_a2_locales" CASCADE;
  DROP TABLE "pc16" CASCADE;
  DROP TABLE "pc16_locales" CASCADE;
  DROP TABLE "_pc16_a0_v" CASCADE;
  DROP TABLE "_pc16_a0_v_locales" CASCADE;
  DROP TABLE "_pc16_a1_v" CASCADE;
  DROP TABLE "_pc16_a1_v_locales" CASCADE;
  DROP TABLE "_pc16_a2_v" CASCADE;
  DROP TABLE "_pc16_a2_v_locales" CASCADE;
  DROP TABLE "_pc16_v" CASCADE;
  DROP TABLE "_pc16_v_locales" CASCADE;
  DROP TABLE "pc17_a0" CASCADE;
  DROP TABLE "pc17_a0_locales" CASCADE;
  DROP TABLE "pc17_a1" CASCADE;
  DROP TABLE "pc17_a1_locales" CASCADE;
  DROP TABLE "pc17_a2" CASCADE;
  DROP TABLE "pc17_a2_locales" CASCADE;
  DROP TABLE "pc17_a3" CASCADE;
  DROP TABLE "pc17_a3_locales" CASCADE;
  DROP TABLE "pc17_a4" CASCADE;
  DROP TABLE "pc17_a4_locales" CASCADE;
  DROP TABLE "pc17_a5" CASCADE;
  DROP TABLE "pc17_a5_locales" CASCADE;
  DROP TABLE "pc17_a6" CASCADE;
  DROP TABLE "pc17_a6_locales" CASCADE;
  DROP TABLE "pc17" CASCADE;
  DROP TABLE "pc17_locales" CASCADE;
  DROP TABLE "_pc17_a0_v" CASCADE;
  DROP TABLE "_pc17_a0_v_locales" CASCADE;
  DROP TABLE "_pc17_a1_v" CASCADE;
  DROP TABLE "_pc17_a1_v_locales" CASCADE;
  DROP TABLE "_pc17_a2_v" CASCADE;
  DROP TABLE "_pc17_a2_v_locales" CASCADE;
  DROP TABLE "_pc17_a3_v" CASCADE;
  DROP TABLE "_pc17_a3_v_locales" CASCADE;
  DROP TABLE "_pc17_a4_v" CASCADE;
  DROP TABLE "_pc17_a4_v_locales" CASCADE;
  DROP TABLE "_pc17_a5_v" CASCADE;
  DROP TABLE "_pc17_a5_v_locales" CASCADE;
  DROP TABLE "_pc17_a6_v" CASCADE;
  DROP TABLE "_pc17_a6_v_locales" CASCADE;
  DROP TABLE "_pc17_v" CASCADE;
  DROP TABLE "_pc17_v_locales" CASCADE;
  DROP TABLE "pc18_a0" CASCADE;
  DROP TABLE "pc18_a0_locales" CASCADE;
  DROP TABLE "pc18_a1" CASCADE;
  DROP TABLE "pc18_a1_locales" CASCADE;
  DROP TABLE "pc18_a2" CASCADE;
  DROP TABLE "pc18_a2_locales" CASCADE;
  DROP TABLE "pc18" CASCADE;
  DROP TABLE "pc18_locales" CASCADE;
  DROP TABLE "_pc18_a0_v" CASCADE;
  DROP TABLE "_pc18_a0_v_locales" CASCADE;
  DROP TABLE "_pc18_a1_v" CASCADE;
  DROP TABLE "_pc18_a1_v_locales" CASCADE;
  DROP TABLE "_pc18_a2_v" CASCADE;
  DROP TABLE "_pc18_a2_v_locales" CASCADE;
  DROP TABLE "_pc18_v" CASCADE;
  DROP TABLE "_pc18_v_locales" CASCADE;
  DROP TABLE "pc19_a2" CASCADE;
  DROP TABLE "pc19_a2_locales" CASCADE;
  DROP TABLE "pc19_a1" CASCADE;
  DROP TABLE "pc19_a1_locales" CASCADE;
  DROP TABLE "pc19_a0" CASCADE;
  DROP TABLE "pc19_a0_locales" CASCADE;
  DROP TABLE "pc19" CASCADE;
  DROP TABLE "pc19_locales" CASCADE;
  DROP TABLE "_pc19_a2_v" CASCADE;
  DROP TABLE "_pc19_a2_v_locales" CASCADE;
  DROP TABLE "_pc19_a1_v" CASCADE;
  DROP TABLE "_pc19_a1_v_locales" CASCADE;
  DROP TABLE "_pc19_a0_v" CASCADE;
  DROP TABLE "_pc19_a0_v_locales" CASCADE;
  DROP TABLE "_pc19_v" CASCADE;
  DROP TABLE "_pc19_v_locales" CASCADE;
  DROP TABLE "pc20" CASCADE;
  DROP TABLE "pc20_locales" CASCADE;
  DROP TABLE "_pc20_v" CASCADE;
  DROP TABLE "_pc20_v_locales" CASCADE;
  DROP TABLE "pc21_a1" CASCADE;
  DROP TABLE "pc21_a1_locales" CASCADE;
  DROP TABLE "pc21_a2" CASCADE;
  DROP TABLE "pc21_a2_locales" CASCADE;
  DROP TABLE "pc21_a0" CASCADE;
  DROP TABLE "pc21_a0_locales" CASCADE;
  DROP TABLE "pc21_a3" CASCADE;
  DROP TABLE "pc21_a3_locales" CASCADE;
  DROP TABLE "pc21_a4" CASCADE;
  DROP TABLE "pc21_a4_locales" CASCADE;
  DROP TABLE "pc21" CASCADE;
  DROP TABLE "pc21_locales" CASCADE;
  DROP TABLE "_pc21_a1_v" CASCADE;
  DROP TABLE "_pc21_a1_v_locales" CASCADE;
  DROP TABLE "_pc21_a2_v" CASCADE;
  DROP TABLE "_pc21_a2_v_locales" CASCADE;
  DROP TABLE "_pc21_a0_v" CASCADE;
  DROP TABLE "_pc21_a0_v_locales" CASCADE;
  DROP TABLE "_pc21_a3_v" CASCADE;
  DROP TABLE "_pc21_a3_v_locales" CASCADE;
  DROP TABLE "_pc21_a4_v" CASCADE;
  DROP TABLE "_pc21_a4_v_locales" CASCADE;
  DROP TABLE "_pc21_v" CASCADE;
  DROP TABLE "_pc21_v_locales" CASCADE;
  DROP TABLE "pc22_a0" CASCADE;
  DROP TABLE "pc22_a0_locales" CASCADE;
  DROP TABLE "pc22" CASCADE;
  DROP TABLE "pc22_locales" CASCADE;
  DROP TABLE "_pc22_a0_v" CASCADE;
  DROP TABLE "_pc22_a0_v_locales" CASCADE;
  DROP TABLE "_pc22_v" CASCADE;
  DROP TABLE "_pc22_v_locales" CASCADE;
  DROP TABLE "pc23" CASCADE;
  DROP TABLE "pc23_locales" CASCADE;
  DROP TABLE "_pc23_v" CASCADE;
  DROP TABLE "_pc23_v_locales" CASCADE;
  DROP TYPE "public"."enum_pc0_a1_venue_key";
  DROP TYPE "public"."enum_pc0_a1_image_key";
  DROP TYPE "public"."enum_pc0_status";
  DROP TYPE "public"."enum__pc0_a1_v_venue_key";
  DROP TYPE "public"."enum__pc0_a1_v_image_key";
  DROP TYPE "public"."enum__pc0_v_version_status";
  DROP TYPE "public"."enum__pc0_v_published_locale";
  DROP TYPE "public"."enum_pc1_status";
  DROP TYPE "public"."enum__pc1_v_version_status";
  DROP TYPE "public"."enum__pc1_v_published_locale";
  DROP TYPE "public"."enum_pc2_status";
  DROP TYPE "public"."enum__pc2_v_version_status";
  DROP TYPE "public"."enum__pc2_v_published_locale";
  DROP TYPE "public"."enum_pc3_status";
  DROP TYPE "public"."enum__pc3_v_version_status";
  DROP TYPE "public"."enum__pc3_v_published_locale";
  DROP TYPE "public"."enum_pc4_a0_venue_key";
  DROP TYPE "public"."enum_pc4_status";
  DROP TYPE "public"."enum__pc4_a0_v_venue_key";
  DROP TYPE "public"."enum__pc4_v_version_status";
  DROP TYPE "public"."enum__pc4_v_published_locale";
  DROP TYPE "public"."enum_pc5_status";
  DROP TYPE "public"."enum__pc5_v_version_status";
  DROP TYPE "public"."enum__pc5_v_published_locale";
  DROP TYPE "public"."enum_pc6_a5_reference";
  DROP TYPE "public"."enum_pc6_a6_reference";
  DROP TYPE "public"."enum_pc6_status";
  DROP TYPE "public"."enum__pc6_a5_v_reference";
  DROP TYPE "public"."enum__pc6_a6_v_reference";
  DROP TYPE "public"."enum__pc6_v_version_status";
  DROP TYPE "public"."enum__pc6_v_published_locale";
  DROP TYPE "public"."enum_pc7_status";
  DROP TYPE "public"."enum__pc7_v_version_status";
  DROP TYPE "public"."enum__pc7_v_published_locale";
  DROP TYPE "public"."enum_pc8_status";
  DROP TYPE "public"."enum__pc8_v_version_status";
  DROP TYPE "public"."enum__pc8_v_published_locale";
  DROP TYPE "public"."enum_pc9_status";
  DROP TYPE "public"."enum__pc9_v_version_status";
  DROP TYPE "public"."enum__pc9_v_published_locale";
  DROP TYPE "public"."enum_pc10_status";
  DROP TYPE "public"."enum__pc10_v_version_status";
  DROP TYPE "public"."enum__pc10_v_published_locale";
  DROP TYPE "public"."enum_pc11_a1_venue_key";
  DROP TYPE "public"."enum_pc11_a1_image_key";
  DROP TYPE "public"."enum_pc11_a0_featured_card_venue_key";
  DROP TYPE "public"."enum_pc11_a0_featured_card_image_key";
  DROP TYPE "public"."enum_pc11_a3_venue_key";
  DROP TYPE "public"."enum_pc11_a3_image_key";
  DROP TYPE "public"."enum_pc11_a4_featured_card_venue_key";
  DROP TYPE "public"."enum_pc11_a4_featured_card_image_key";
  DROP TYPE "public"."enum_pc11_status";
  DROP TYPE "public"."enum__pc11_a1_v_venue_key";
  DROP TYPE "public"."enum__pc11_a1_v_image_key";
  DROP TYPE "public"."enum__pc11_a0_v_featured_card_venue_key";
  DROP TYPE "public"."enum__pc11_a0_v_featured_card_image_key";
  DROP TYPE "public"."enum__pc11_a3_v_venue_key";
  DROP TYPE "public"."enum__pc11_a3_v_image_key";
  DROP TYPE "public"."enum__pc11_a4_v_featured_card_venue_key";
  DROP TYPE "public"."enum__pc11_a4_v_featured_card_image_key";
  DROP TYPE "public"."enum__pc11_v_version_status";
  DROP TYPE "public"."enum__pc11_v_published_locale";
  DROP TYPE "public"."enum_pc12_status";
  DROP TYPE "public"."enum__pc12_v_version_status";
  DROP TYPE "public"."enum__pc12_v_published_locale";
  DROP TYPE "public"."enum_pc13_a2_icon";
  DROP TYPE "public"."enum_pc13_status";
  DROP TYPE "public"."enum__pc13_a2_v_icon";
  DROP TYPE "public"."enum__pc13_v_version_status";
  DROP TYPE "public"."enum__pc13_v_published_locale";
  DROP TYPE "public"."enum_pc14_hero_venue_key";
  DROP TYPE "public"."enum_pc14_hero_image_key";
  DROP TYPE "public"."enum_pc14_features_experience_image_key";
  DROP TYPE "public"."enum_pc14_features_menu_image_key";
  DROP TYPE "public"."enum_pc14_features_atmosphere_image_key";
  DROP TYPE "public"."enum_pc14_location_image_key";
  DROP TYPE "public"."enum_pc14_status";
  DROP TYPE "public"."enum__pc14_v_version_hero_venue_key";
  DROP TYPE "public"."enum__pc14_v_version_hero_image_key";
  DROP TYPE "public"."enum__pc14_v_version_features_experience_image_key";
  DROP TYPE "public"."enum__pc14_v_version_features_menu_image_key";
  DROP TYPE "public"."enum__pc14_v_version_features_atmosphere_image_key";
  DROP TYPE "public"."enum__pc14_v_version_location_image_key";
  DROP TYPE "public"."enum__pc14_v_version_status";
  DROP TYPE "public"."enum__pc14_v_published_locale";
  DROP TYPE "public"."enum_pc15_status";
  DROP TYPE "public"."enum__pc15_v_version_status";
  DROP TYPE "public"."enum__pc15_v_published_locale";
  DROP TYPE "public"."enum_pc16_a1_icon";
  DROP TYPE "public"."enum_pc16_status";
  DROP TYPE "public"."enum__pc16_a1_v_icon";
  DROP TYPE "public"."enum__pc16_v_version_status";
  DROP TYPE "public"."enum__pc16_v_published_locale";
  DROP TYPE "public"."enum_pc17_status";
  DROP TYPE "public"."enum__pc17_v_version_status";
  DROP TYPE "public"."enum__pc17_v_published_locale";
  DROP TYPE "public"."enum_pc18_a1_venue_key";
  DROP TYPE "public"."enum_pc18_a1_image_key";
  DROP TYPE "public"."enum_pc18_status";
  DROP TYPE "public"."enum__pc18_a1_v_venue_key";
  DROP TYPE "public"."enum__pc18_a1_v_image_key";
  DROP TYPE "public"."enum__pc18_v_version_status";
  DROP TYPE "public"."enum__pc18_v_published_locale";
  DROP TYPE "public"."enum_pc19_a1_venue_key";
  DROP TYPE "public"."enum_pc19_a1_image_key";
  DROP TYPE "public"."enum_pc19_a0_reference";
  DROP TYPE "public"."enum_pc19_status";
  DROP TYPE "public"."enum__pc19_a1_v_venue_key";
  DROP TYPE "public"."enum__pc19_a1_v_image_key";
  DROP TYPE "public"."enum__pc19_a0_v_reference";
  DROP TYPE "public"."enum__pc19_v_version_status";
  DROP TYPE "public"."enum__pc19_v_published_locale";
  DROP TYPE "public"."enum_pc20_status";
  DROP TYPE "public"."enum__pc20_v_version_status";
  DROP TYPE "public"."enum__pc20_v_published_locale";
  DROP TYPE "public"."enum_pc21_a0_venue_key";
  DROP TYPE "public"."enum_pc21_a0_image_key";
  DROP TYPE "public"."enum_pc21_a4_venue_key";
  DROP TYPE "public"."enum_pc21_status";
  DROP TYPE "public"."enum__pc21_a0_v_venue_key";
  DROP TYPE "public"."enum__pc21_a0_v_image_key";
  DROP TYPE "public"."enum__pc21_a4_v_venue_key";
  DROP TYPE "public"."enum__pc21_v_version_status";
  DROP TYPE "public"."enum__pc21_v_published_locale";
  DROP TYPE "public"."enum_pc22_status";
  DROP TYPE "public"."enum__pc22_v_version_status";
  DROP TYPE "public"."enum__pc22_v_published_locale";
  DROP TYPE "public"."enum_pc23_status";
  DROP TYPE "public"."enum__pc23_v_version_status";
  DROP TYPE "public"."enum__pc23_v_published_locale";`)
}
