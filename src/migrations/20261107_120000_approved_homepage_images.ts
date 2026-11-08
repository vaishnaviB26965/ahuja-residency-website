import { type MigrateUpArgs, sql } from "@payloadcms/db-postgres";

/** Promote approved selections, including saved drafts and historical versions.
 * Keep the archived columns intact so a source rollback does not lose media.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "properties"
      SET "homepage_image_id" = "redesign_homepage_image_id"
      WHERE "redesign_homepage_image_id" IS NOT NULL;
    UPDATE "_properties_v"
      SET "version_homepage_image_id" = "version_redesign_homepage_image_id"
      WHERE "version_redesign_homepage_image_id" IS NOT NULL;
  `);
}

export async function down(): Promise<void> {
  // A no-op would remove the migration ledger entry and allow the next migrate
  // to overwrite later editorial changes with the archived selections.
  throw new Error(
    "Cannot roll back approved homepage image promotion. Roll back application code only and retain this migration; restoring earlier selections requires a reviewed content recovery.",
  );
}
