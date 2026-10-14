import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings_upcoming_hotels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "site_settings_upcoming_hotels_locales" (
  	"name" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_version_upcoming_hotels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_settings_v_version_upcoming_hotels_locales" (
  	"name" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "site_settings_upcoming_hotels" ADD CONSTRAINT "site_settings_upcoming_hotels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_upcoming_hotels_locales" ADD CONSTRAINT "site_settings_upcoming_hotels_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_upcoming_hotels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_upcoming_hotels" ADD CONSTRAINT "_site_settings_v_version_upcoming_hotels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v_version_upcoming_hotels_locales" ADD CONSTRAINT "_site_settings_v_version_upcoming_hotels_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v_version_upcoming_hotels"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_upcoming_hotels_order_idx" ON "site_settings_upcoming_hotels" USING btree ("_order");
  CREATE INDEX "site_settings_upcoming_hotels_parent_id_idx" ON "site_settings_upcoming_hotels" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_upcoming_hotels_locales_locale_parent_id_uniqu" ON "site_settings_upcoming_hotels_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_upcoming_hotels_order_idx" ON "_site_settings_v_version_upcoming_hotels" USING btree ("_order");
  CREATE INDEX "_site_settings_v_version_upcoming_hotels_parent_id_idx" ON "_site_settings_v_version_upcoming_hotels" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_site_settings_v_version_upcoming_hotels_locales_locale_pare" ON "_site_settings_v_version_upcoming_hotels_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_upcoming_hotels" CASCADE;
  DROP TABLE "site_settings_upcoming_hotels_locales" CASCADE;
  DROP TABLE "_site_settings_v_version_upcoming_hotels" CASCADE;
  DROP TABLE "_site_settings_v_version_upcoming_hotels_locales" CASCADE;`)
}
