import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_locales" DROP COLUMN "contact_cta_image_alt";
  ALTER TABLE "_site_settings_v_locales" DROP COLUMN "version_contact_cta_image_alt";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_locales" ADD COLUMN "contact_cta_image_alt" varchar;
  ALTER TABLE "_site_settings_v_locales" ADD COLUMN "version_contact_cta_image_alt" varchar;`)
}
