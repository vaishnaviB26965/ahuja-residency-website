import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "properties_hero_image_focal_points" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "x" numeric,
    "y" numeric
  );

  CREATE TABLE "_properties_v_version_hero_image_focal_points" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "x" numeric,
    "y" numeric,
    "_uuid" varchar
  );

  ALTER TABLE "properties_hero_image_focal_points" ADD CONSTRAINT "properties_hero_image_focal_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_hero_image_focal_points" ADD CONSTRAINT "_properties_v_version_hero_image_focal_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "properties_hero_image_focal_points_order_idx" ON "properties_hero_image_focal_points" USING btree ("_order");
  CREATE INDEX "properties_hero_image_focal_points_parent_id_idx" ON "properties_hero_image_focal_points" USING btree ("_parent_id");
  CREATE INDEX "_properties_v_version_hero_image_focal_points_order_idx" ON "_properties_v_version_hero_image_focal_points" USING btree ("_order");
  CREATE INDEX "_properties_v_version_hero_image_focal_points_parent_id_idx" ON "_properties_v_version_hero_image_focal_points" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "properties_hero_image_focal_points" CASCADE;
  DROP TABLE "_properties_v_version_hero_image_focal_points" CASCADE;`)
}
