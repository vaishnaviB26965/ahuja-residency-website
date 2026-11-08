/** Rehearse media promotion on temporary tables; never touch shared data. */
import assert from "node:assert/strict";
import { getPayload } from "payload";
import { sql } from "@payloadcms/db-postgres";
import config from "../src/payload.config";
import {
  up,
  down,
} from "../src/migrations/20261107_120000_approved_homepage_images";

const database = new URL(process.env.DATABASE_URL ?? "");
if (
  process.env.VERCEL ||
  process.env.BLOB_READ_WRITE_TOKEN ||
  !["localhost", "127.0.0.1"].includes(database.hostname)
)
  throw new Error("Use an isolated loopback database.");
const payload = await getPayload({ config });
try {
  await payload.db.drizzle.transaction(async (db) => {
    // Temporary tables shadow the real names only on this transaction's connection.
    await db.execute(sql`
      CREATE TEMP TABLE properties (id integer, homepage_image_id integer, redesign_homepage_image_id integer) ON COMMIT DROP;
      CREATE TEMP TABLE _properties_v (id integer, version_homepage_image_id integer, version_redesign_homepage_image_id integer) ON COMMIT DROP;
      INSERT INTO properties VALUES (1, 10, 20), (2, 30, NULL), (3, NULL, 40), (4, NULL, NULL);
      INSERT INTO _properties_v VALUES (1, 50, 60), (2, 70, NULL), (3, NULL, 80);
    `);
    const args = { db, payload, req: {} } as unknown as Parameters<
      typeof up
    >[0];
    await up(args);
    assert.deepEqual(
      (await db.execute(sql`SELECT * FROM properties ORDER BY id`)).rows,
      [
        { id: 1, homepage_image_id: 20, redesign_homepage_image_id: 20 },
        { id: 2, homepage_image_id: 30, redesign_homepage_image_id: null },
        { id: 3, homepage_image_id: 40, redesign_homepage_image_id: 40 },
        { id: 4, homepage_image_id: null, redesign_homepage_image_id: null },
      ],
    );
    assert.deepEqual(
      (
        await db.execute(
          sql`SELECT version_homepage_image_id FROM _properties_v ORDER BY id`,
        )
      ).rows,
      [
        { version_homepage_image_id: 60 },
        { version_homepage_image_id: 70 },
        { version_homepage_image_id: 80 },
      ],
    );
    await db.execute(
      sql`UPDATE properties SET homepage_image_id = 90 WHERE id = 1`,
    );
    await db.execute(
      sql`UPDATE _properties_v SET version_homepage_image_id = 100 WHERE id = 1`,
    );
    await assert.rejects(
      down(),
      /Cannot roll back approved homepage image promotion/,
    );
    assert.equal(
      (
        await db.execute(
          sql`SELECT homepage_image_id FROM properties WHERE id = 1`,
        )
      ).rows[0].homepage_image_id,
      90,
    );
    assert.equal(
      (
        await db.execute(
          sql`SELECT version_homepage_image_id FROM _properties_v WHERE id = 1`,
        )
      ).rows[0].version_homepage_image_id,
      100,
    );
  });
  console.log(
    "Approved media promotion preserves missing selections, saved versions and archived values; rollback is blocked before later edits or the migration ledger can change.",
  );
} finally {
  await payload.destroy();
}
