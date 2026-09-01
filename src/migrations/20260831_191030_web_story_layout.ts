import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "web_stories" WHERE "_status" = 'published') THEN
      RAISE EXCEPTION 'web_story_layout refuses to rewrite published Story layout data';
    END IF;
  END $$;
  CREATE TYPE "public"."enum_web_stories_slides_artwork_layers_object_fit" AS ENUM('fill', 'contain', 'cover');
  CREATE TYPE "public"."enum_web_stories_slides_text_blocks_kind" AS ENUM('heading', 'body');
  CREATE TYPE "public"."enum_web_stories_slides_text_blocks_font_weight" AS ENUM('300', '400', '500', '600', '700', '800');
  CREATE TYPE "public"."enum_web_stories_slides_text_blocks_text_align" AS ENUM('start', 'center', 'end', 'left', 'right');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_artwork_layers_object_fit" AS ENUM('fill', 'contain', 'cover');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_blocks_kind" AS ENUM('heading', 'body');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_blocks_font_weight" AS ENUM('300', '400', '500', '600', '700', '800');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_blocks_text_align" AS ENUM('start', 'center', 'end', 'left', 'right');
  CREATE TABLE "web_stories_slides_artwork_layers" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"image_id" integer,
	"x" numeric,
	"y" numeric,
	"width" numeric,
	"height" numeric,
	"object_fit" "enum_web_stories_slides_artwork_layers_object_fit" DEFAULT 'fill'
  );

  CREATE TABLE "web_stories_slides_text_blocks" (
	"_order" integer NOT NULL,
	"_parent_id" varchar NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"kind" "enum_web_stories_slides_text_blocks_kind" DEFAULT 'body',
	"text" varchar,
	"x" numeric,
	"y" numeric,
	"width" numeric,
	"height" numeric,
	"text_color" varchar DEFAULT 'rgb(255, 255, 255)',
	"font_size" numeric,
	"line_height" numeric,
	"font_weight" "enum_web_stories_slides_text_blocks_font_weight" DEFAULT '400',
	"text_align" "enum_web_stories_slides_text_blocks_text_align" DEFAULT 'start'
  );

  CREATE TABLE "_web_stories_v_version_slides_artwork_layers" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"image_id" integer,
	"x" numeric,
	"y" numeric,
	"width" numeric,
	"height" numeric,
	"object_fit" "enum__web_stories_v_version_slides_artwork_layers_object_fit" DEFAULT 'fill',
	"_uuid" varchar
  );

  CREATE TABLE "_web_stories_v_version_slides_text_blocks" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"kind" "enum__web_stories_v_version_slides_text_blocks_kind" DEFAULT 'body',
	"text" varchar,
	"x" numeric,
	"y" numeric,
	"width" numeric,
	"height" numeric,
	"text_color" varchar DEFAULT 'rgb(255, 255, 255)',
	"font_size" numeric,
	"line_height" numeric,
	"font_weight" "enum__web_stories_v_version_slides_text_blocks_font_weight" DEFAULT '400',
	"text_align" "enum__web_stories_v_version_slides_text_blocks_text_align" DEFAULT 'start',
	"_uuid" varchar
  );

  ALTER TABLE "web_stories_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_web_stories_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "web_stories_rels" CASCADE;
  DROP TABLE "_web_stories_v_rels" CASCADE;
  DROP INDEX "web_stories_sort_order_idx";
  DROP INDEX "_web_stories_v_version_version_sort_order_idx";
  ALTER TABLE "web_stories" ADD COLUMN "poster_landscape_id" integer;
  ALTER TABLE "web_stories" ADD COLUMN "poster_square_id" integer;
  ALTER TABLE "_web_stories_v" ADD COLUMN "version_poster_landscape_id" integer;
  ALTER TABLE "_web_stories_v" ADD COLUMN "version_poster_square_id" integer;
  ALTER TABLE "web_stories_slides_artwork_layers" ADD CONSTRAINT "web_stories_slides_artwork_layers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "web_stories_slides_artwork_layers" ADD CONSTRAINT "web_stories_slides_artwork_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."web_stories_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "web_stories_slides_text_blocks" ADD CONSTRAINT "web_stories_slides_text_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."web_stories_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ADD CONSTRAINT "_web_stories_v_version_slides_artwork_layers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ADD CONSTRAINT "_web_stories_v_version_slides_artwork_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_web_stories_v_version_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ADD CONSTRAINT "_web_stories_v_version_slides_text_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_web_stories_v_version_slides"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "web_stories_slides_artwork_layers_order_idx" ON "web_stories_slides_artwork_layers" USING btree ("_order");
  CREATE INDEX "web_stories_slides_artwork_layers_parent_id_idx" ON "web_stories_slides_artwork_layers" USING btree ("_parent_id");
  CREATE INDEX "web_stories_slides_artwork_layers_image_idx" ON "web_stories_slides_artwork_layers" USING btree ("image_id");
  CREATE INDEX "web_stories_slides_text_blocks_order_idx" ON "web_stories_slides_text_blocks" USING btree ("_order");
  CREATE INDEX "web_stories_slides_text_blocks_parent_id_idx" ON "web_stories_slides_text_blocks" USING btree ("_parent_id");
  CREATE INDEX "_web_stories_v_version_slides_artwork_layers_order_idx" ON "_web_stories_v_version_slides_artwork_layers" USING btree ("_order");
  CREATE INDEX "_web_stories_v_version_slides_artwork_layers_parent_id_idx" ON "_web_stories_v_version_slides_artwork_layers" USING btree ("_parent_id");
  CREATE INDEX "_web_stories_v_version_slides_artwork_layers_image_idx" ON "_web_stories_v_version_slides_artwork_layers" USING btree ("image_id");
  CREATE INDEX "_web_stories_v_version_slides_text_blocks_order_idx" ON "_web_stories_v_version_slides_text_blocks" USING btree ("_order");
  CREATE INDEX "_web_stories_v_version_slides_text_blocks_parent_id_idx" ON "_web_stories_v_version_slides_text_blocks" USING btree ("_parent_id");
  ALTER TABLE "web_stories" ADD CONSTRAINT "web_stories_poster_landscape_id_media_id_fk" FOREIGN KEY ("poster_landscape_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "web_stories" ADD CONSTRAINT "web_stories_poster_square_id_media_id_fk" FOREIGN KEY ("poster_square_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_web_stories_v" ADD CONSTRAINT "_web_stories_v_version_poster_landscape_id_media_id_fk" FOREIGN KEY ("version_poster_landscape_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_web_stories_v" ADD CONSTRAINT "_web_stories_v_version_poster_square_id_media_id_fk" FOREIGN KEY ("version_poster_square_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "web_stories_poster_landscape_idx" ON "web_stories" USING btree ("poster_landscape_id");
  CREATE INDEX "web_stories_poster_square_idx" ON "web_stories" USING btree ("poster_square_id");
  CREATE INDEX "_web_stories_v_version_version_poster_landscape_idx" ON "_web_stories_v" USING btree ("version_poster_landscape_id");
  CREATE INDEX "_web_stories_v_version_version_poster_square_idx" ON "_web_stories_v" USING btree ("version_poster_square_id");
  ALTER TABLE "web_stories_slides" DROP COLUMN "heading";
  ALTER TABLE "web_stories_slides" DROP COLUMN "body";
  ALTER TABLE "web_stories_slides" DROP COLUMN "text_position";
  ALTER TABLE "web_stories_slides" DROP COLUMN "text_tone";
  ALTER TABLE "_web_stories_v_version_slides" DROP COLUMN "heading";
  ALTER TABLE "_web_stories_v_version_slides" DROP COLUMN "body";
  ALTER TABLE "_web_stories_v_version_slides" DROP COLUMN "text_position";
  ALTER TABLE "_web_stories_v_version_slides" DROP COLUMN "text_tone";
  DROP TYPE "public"."enum_web_stories_slides_text_position";
  DROP TYPE "public"."enum_web_stories_slides_text_tone";
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_position";
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_tone";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "web_stories") OR EXISTS (SELECT 1 FROM "_web_stories_v") THEN
      RAISE EXCEPTION 'web_story_layout cannot roll back while Web Story records or versions exist';
    END IF;
  END $$;
  CREATE TYPE "public"."enum_web_stories_slides_text_position" AS ENUM('top', 'middle', 'bottom');
  CREATE TYPE "public"."enum_web_stories_slides_text_tone" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_position" AS ENUM('top', 'middle', 'bottom');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_tone" AS ENUM('light', 'dark');
  CREATE TABLE "web_stories_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"media_id" integer
  );

  CREATE TABLE "_web_stories_v_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"media_id" integer
  );

  ALTER TABLE "web_stories_slides_artwork_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "web_stories_slides_text_blocks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "web_stories_slides_artwork_layers" CASCADE;
  DROP TABLE "web_stories_slides_text_blocks" CASCADE;
  DROP TABLE "_web_stories_v_version_slides_artwork_layers" CASCADE;
  DROP TABLE "_web_stories_v_version_slides_text_blocks" CASCADE;
  ALTER TABLE "web_stories" DROP CONSTRAINT "web_stories_poster_landscape_id_media_id_fk";

  ALTER TABLE "web_stories" DROP CONSTRAINT "web_stories_poster_square_id_media_id_fk";

  ALTER TABLE "_web_stories_v" DROP CONSTRAINT "_web_stories_v_version_poster_landscape_id_media_id_fk";

  ALTER TABLE "_web_stories_v" DROP CONSTRAINT "_web_stories_v_version_poster_square_id_media_id_fk";

  DROP INDEX "web_stories_poster_landscape_idx";
  DROP INDEX "web_stories_poster_square_idx";
  DROP INDEX "_web_stories_v_version_version_poster_landscape_idx";
  DROP INDEX "_web_stories_v_version_version_poster_square_idx";
  ALTER TABLE "web_stories_slides" ADD COLUMN "heading" varchar;
  ALTER TABLE "web_stories_slides" ADD COLUMN "body" varchar;
  ALTER TABLE "web_stories_slides" ADD COLUMN "text_position" "enum_web_stories_slides_text_position" DEFAULT 'bottom';
  ALTER TABLE "web_stories_slides" ADD COLUMN "text_tone" "enum_web_stories_slides_text_tone" DEFAULT 'light';
  ALTER TABLE "_web_stories_v_version_slides" ADD COLUMN "heading" varchar;
  ALTER TABLE "_web_stories_v_version_slides" ADD COLUMN "body" varchar;
  ALTER TABLE "_web_stories_v_version_slides" ADD COLUMN "text_position" "enum__web_stories_v_version_slides_text_position" DEFAULT 'bottom';
  ALTER TABLE "_web_stories_v_version_slides" ADD COLUMN "text_tone" "enum__web_stories_v_version_slides_text_tone" DEFAULT 'light';
  ALTER TABLE "web_stories_rels" ADD CONSTRAINT "web_stories_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."web_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "web_stories_rels" ADD CONSTRAINT "web_stories_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_web_stories_v_rels" ADD CONSTRAINT "_web_stories_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_web_stories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_web_stories_v_rels" ADD CONSTRAINT "_web_stories_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "web_stories_rels_order_idx" ON "web_stories_rels" USING btree ("order");
  CREATE INDEX "web_stories_rels_parent_idx" ON "web_stories_rels" USING btree ("parent_id");
  CREATE INDEX "web_stories_rels_path_idx" ON "web_stories_rels" USING btree ("path");
  CREATE INDEX "web_stories_rels_media_id_idx" ON "web_stories_rels" USING btree ("media_id");
  CREATE INDEX "_web_stories_v_rels_order_idx" ON "_web_stories_v_rels" USING btree ("order");
  CREATE INDEX "_web_stories_v_rels_parent_idx" ON "_web_stories_v_rels" USING btree ("parent_id");
  CREATE INDEX "_web_stories_v_rels_path_idx" ON "_web_stories_v_rels" USING btree ("path");
  CREATE INDEX "_web_stories_v_rels_media_id_idx" ON "_web_stories_v_rels" USING btree ("media_id");
  CREATE UNIQUE INDEX "web_stories_sort_order_idx" ON "web_stories" USING btree ("sort_order");
  CREATE INDEX "_web_stories_v_version_version_sort_order_idx" ON "_web_stories_v" USING btree ("version_sort_order");
  ALTER TABLE "web_stories" DROP COLUMN "poster_landscape_id";
  ALTER TABLE "web_stories" DROP COLUMN "poster_square_id";
  ALTER TABLE "_web_stories_v" DROP COLUMN "version_poster_landscape_id";
  ALTER TABLE "_web_stories_v" DROP COLUMN "version_poster_square_id";
  DROP TYPE "public"."enum_web_stories_slides_artwork_layers_object_fit";
  DROP TYPE "public"."enum_web_stories_slides_text_blocks_kind";
  DROP TYPE "public"."enum_web_stories_slides_text_blocks_font_weight";
  DROP TYPE "public"."enum_web_stories_slides_text_blocks_text_align";
  DROP TYPE "public"."enum__web_stories_v_version_slides_artwork_layers_object_fit";
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_blocks_kind";
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_blocks_font_weight";
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_blocks_text_align";`)
}
