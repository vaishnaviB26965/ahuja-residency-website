import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "properties" ADD COLUMN "redesign_homepage_image_id" integer;
  ALTER TABLE "_properties_v" ADD COLUMN "version_redesign_homepage_image_id" integer;
  ALTER TABLE "properties" ADD CONSTRAINT "properties_redesign_homepage_image_id_media_id_fk" FOREIGN KEY ("redesign_homepage_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_properties_v" ADD CONSTRAINT "_properties_v_version_redesign_homepage_image_id_media_id_fk" FOREIGN KEY ("version_redesign_homepage_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "properties_redesign_homepage_image_idx" ON "properties" USING btree ("redesign_homepage_image_id");
  CREATE INDEX "_properties_v_version_version_redesign_homepage_image_idx" ON "_properties_v" USING btree ("version_redesign_homepage_image_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DO $$
   BEGIN
     IF EXISTS (SELECT 1 FROM "properties" WHERE "redesign_homepage_image_id" IS NOT NULL)
       OR EXISTS (SELECT 1 FROM "_properties_v" WHERE "version_redesign_homepage_image_id" IS NOT NULL) THEN
       RAISE EXCEPTION 'Clear new-design homepage media selections and versions explicitly before rollback';
     END IF;
   END $$;
   ALTER TABLE "properties" DROP CONSTRAINT "properties_redesign_homepage_image_id_media_id_fk";

  ALTER TABLE "_properties_v" DROP CONSTRAINT "_properties_v_version_redesign_homepage_image_id_media_id_fk";

  DROP INDEX "properties_redesign_homepage_image_idx";
  DROP INDEX "_properties_v_version_version_redesign_homepage_image_idx";
  ALTER TABLE "properties" DROP COLUMN "redesign_homepage_image_id";
  ALTER TABLE "_properties_v" DROP COLUMN "version_redesign_homepage_image_id";`)
}
