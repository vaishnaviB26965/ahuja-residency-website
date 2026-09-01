import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_web_stories_slides_text_blocks_font_family" AS ENUM('ABeeZee', 'AR One Sans', 'Abril Fatface', 'Aclonica', 'Acme', 'ADLaM Display', 'Alata', 'Arbutus Slab', 'Arial', 'Abyssinica SIL', 'Abel', 'Fauna One', 'Glacial Indifference', 'Playfair Display', 'Roboto');
  CREATE TYPE "public"."enum_web_stories_slides_background_object_fit" AS ENUM('fill', 'contain', 'cover');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_text_blocks_font_family" AS ENUM('ABeeZee', 'AR One Sans', 'Abril Fatface', 'Aclonica', 'Acme', 'ADLaM Display', 'Alata', 'Arbutus Slab', 'Arial', 'Abyssinica SIL', 'Abel', 'Fauna One', 'Glacial Indifference', 'Playfair Display', 'Roboto');
  CREATE TYPE "public"."enum__web_stories_v_version_slides_background_object_fit" AS ENUM('fill', 'contain', 'cover');
  ALTER TABLE "web_stories_slides_artwork_layers" ADD COLUMN "z_index" numeric DEFAULT 0;
  ALTER TABLE "web_stories_slides_text_blocks" ADD COLUMN "z_index" numeric DEFAULT 0;
  ALTER TABLE "web_stories_slides_text_blocks" ADD COLUMN "font_family" "enum_web_stories_slides_text_blocks_font_family" DEFAULT 'Roboto';
  ALTER TABLE "web_stories_slides_text_blocks" ADD COLUMN "letter_spacing" numeric DEFAULT 0;
  ALTER TABLE "web_stories_slides" ADD COLUMN "background_object_fit" "enum_web_stories_slides_background_object_fit" DEFAULT 'fill';
  ALTER TABLE "web_stories_slides" ADD COLUMN "background_object_position" varchar DEFAULT '50% 50%';
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" ADD COLUMN "z_index" numeric DEFAULT 0;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ADD COLUMN "z_index" numeric DEFAULT 0;
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ADD COLUMN "font_family" "enum__web_stories_v_version_slides_text_blocks_font_family" DEFAULT 'Roboto';
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" ADD COLUMN "letter_spacing" numeric DEFAULT 0;
  ALTER TABLE "_web_stories_v_version_slides" ADD COLUMN "background_object_fit" "enum__web_stories_v_version_slides_background_object_fit" DEFAULT 'fill';
  ALTER TABLE "_web_stories_v_version_slides" ADD COLUMN "background_object_position" varchar DEFAULT '50% 50%';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "web_stories") OR EXISTS (SELECT 1 FROM "_web_stories_v") THEN
      RAISE EXCEPTION 'web_story_visual_layers cannot roll back while Web Story records or versions exist';
    END IF;
  END $$;
  ALTER TABLE "web_stories_slides_artwork_layers" DROP COLUMN "z_index";
  ALTER TABLE "web_stories_slides_text_blocks" DROP COLUMN "z_index";
  ALTER TABLE "web_stories_slides_text_blocks" DROP COLUMN "font_family";
  ALTER TABLE "web_stories_slides_text_blocks" DROP COLUMN "letter_spacing";
  ALTER TABLE "web_stories_slides" DROP COLUMN "background_object_fit";
  ALTER TABLE "web_stories_slides" DROP COLUMN "background_object_position";
  ALTER TABLE "_web_stories_v_version_slides_artwork_layers" DROP COLUMN "z_index";
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" DROP COLUMN "z_index";
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" DROP COLUMN "font_family";
  ALTER TABLE "_web_stories_v_version_slides_text_blocks" DROP COLUMN "letter_spacing";
  ALTER TABLE "_web_stories_v_version_slides" DROP COLUMN "background_object_fit";
  ALTER TABLE "_web_stories_v_version_slides" DROP COLUMN "background_object_position";
  DROP TYPE "public"."enum_web_stories_slides_text_blocks_font_family";
  DROP TYPE "public"."enum_web_stories_slides_background_object_fit";
  DROP TYPE "public"."enum__web_stories_v_version_slides_text_blocks_font_family";
  DROP TYPE "public"."enum__web_stories_v_version_slides_background_object_fit";`)
}
