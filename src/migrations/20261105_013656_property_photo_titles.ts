import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "properties_photo_titles" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "image_id" integer
  );

  CREATE TABLE "properties_photo_titles_locales" (
    "title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" varchar NOT NULL
  );

  CREATE TABLE "_properties_v_version_photo_titles" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "image_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_properties_v_version_photo_titles_locales" (
    "title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  ALTER TABLE "properties_photo_titles" ADD CONSTRAINT "properties_photo_titles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "properties_photo_titles" ADD CONSTRAINT "properties_photo_titles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "properties_photo_titles_locales" ADD CONSTRAINT "properties_photo_titles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."properties_photo_titles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_photo_titles" ADD CONSTRAINT "_properties_v_version_photo_titles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_properties_v_version_photo_titles" ADD CONSTRAINT "_properties_v_version_photo_titles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_properties_v_version_photo_titles_locales" ADD CONSTRAINT "_properties_v_version_photo_titles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_properties_v_version_photo_titles"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "properties_photo_titles_order_idx" ON "properties_photo_titles" USING btree ("_order");
  CREATE INDEX "properties_photo_titles_parent_id_idx" ON "properties_photo_titles" USING btree ("_parent_id");
  CREATE INDEX "properties_photo_titles_image_idx" ON "properties_photo_titles" USING btree ("image_id");
  CREATE UNIQUE INDEX "properties_photo_titles_locales_locale_parent_id_unique" ON "properties_photo_titles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_properties_v_version_photo_titles_order_idx" ON "_properties_v_version_photo_titles" USING btree ("_order");
  CREATE INDEX "_properties_v_version_photo_titles_parent_id_idx" ON "_properties_v_version_photo_titles" USING btree ("_parent_id");
  CREATE INDEX "_properties_v_version_photo_titles_image_idx" ON "_properties_v_version_photo_titles" USING btree ("image_id");
  CREATE UNIQUE INDEX "_properties_v_version_photo_titles_locales_locale_parent_id_" ON "_properties_v_version_photo_titles_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "properties_photo_titles" CASCADE;
  DROP TABLE "properties_photo_titles_locales" CASCADE;
  DROP TABLE "_properties_v_version_photo_titles" CASCADE;
  DROP TABLE "_properties_v_version_photo_titles_locales" CASCADE;`)
}
