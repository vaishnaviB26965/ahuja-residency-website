import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_web_stories_slides_text_blocks_font_weight" ADD VALUE '900';
  ALTER TYPE "public"."enum__web_stories_v_version_slides_text_blocks_font_weight" ADD VALUE '900';
  ALTER TABLE "web_stories_slides_artwork_layers" ALTER COLUMN "x" SET DEFAULT 8;
  ALTER TABLE "web_stories_slides_artwork_layers" ALTER COLUMN "y" SET DEFAULT 65;
  ALTER TABLE "web_stories_slides_artwork_layers" ALTER COLUMN "width" SET DEFAULT 84;
  ALTER TABLE "web_stories_slides_artwork_layers" ALTER COLUMN "height" SET DEFAULT 25;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "x" SET DEFAULT 8;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "y" SET DEFAULT 65;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "width" SET DEFAULT 84;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "height" SET DEFAULT 25;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "font_size" SET DEFAULT 32;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "line_height" SET DEFAULT 40;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ALTER COLUMN "x" SET DEFAULT 8;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ALTER COLUMN "y" SET DEFAULT 65;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ALTER COLUMN "width" SET DEFAULT 84;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ALTER COLUMN "height" SET DEFAULT 25;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "x" SET DEFAULT 8;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "y" SET DEFAULT 65;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "width" SET DEFAULT 84;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "height" SET DEFAULT 25;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "font_size" SET DEFAULT 32;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "line_height" SET DEFAULT 40;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (
      SELECT 1 FROM "web_stories_slides_text_blocks" WHERE "font_weight"::text = '900'
    ) OR EXISTS (
      SELECT 1 FROM "_web_stories_v_version_slides_text_blocks" WHERE "font_weight"::text = '900'
    ) THEN
      RAISE EXCEPTION 'web_story_font_weight cannot roll back while 900-weight Story text exists';
    END IF;
  END $$;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "font_weight" SET DATA TYPE text;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "font_weight" SET DEFAULT '400'::text;
  DROP TYPE "public"."enum_web_stories_slides_text_blocks_font_weight";
  CREATE TYPE "public"."enum_web_stories_slides_text_blocks_font_weight" AS ENUM('300', '400', '500', '600', '700', '800');
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "font_weight" SET DEFAULT '400'::"public"."enum_web_stories_slides_text_blocks_font_weight";
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "font_weight" SET DATA TYPE "public"."enum_web_stories_slides_text_blocks_font_weight" USING "font_weight"::"public"."enum_web_stories_slides_text_blocks_font_weight";
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "font_weight" SET DATA TYPE text;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "font_weight" SET DEFAULT '400'::text;
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_blocks_font_weight";
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_blocks_font_weight" AS ENUM('300', '400', '500', '600', '700', '800');
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "font_weight" SET DEFAULT '400'::"public"."enum__web_stories_v_version_slides_text_blocks_font_weight";
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "font_weight" SET DATA TYPE "public"."enum__web_stories_v_version_slides_text_blocks_font_weight" USING "font_weight"::"public"."enum__web_stories_v_version_slides_text_blocks_font_weight";
  ALTER TABLE "web_stories_slides_artwork_layers" ALTER COLUMN "x" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_artwork_layers" ALTER COLUMN "y" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_artwork_layers" ALTER COLUMN "width" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_artwork_layers" ALTER COLUMN "height" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "x" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "y" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "width" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "height" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "font_size" DROP DEFAULT;
  ALTER TABLE "web_stories_slides_text_blocks" ALTER COLUMN "line_height" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ALTER COLUMN "x" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ALTER COLUMN "y" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ALTER COLUMN "width" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ALTER COLUMN "height" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "x" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "y" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "width" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "height" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "font_size" DROP DEFAULT;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ALTER COLUMN "line_height" DROP DEFAULT;`)
}
