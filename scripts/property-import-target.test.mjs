import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  assertPreviewImportEnvironment,
  getSupabaseProjectRef,
  matchesImportHash,
  previewSupabaseProjectRef,
  previewVercelBlobStoreId,
} from "../src/cms/property-import-target.ts";

const validEnvironment = {
  BLOB_READ_WRITE_TOKEN: `vercel_blob_rw_${previewVercelBlobStoreId}_secret`,
  DATABASE_URL: `postgresql://postgres:secret@db.${previewSupabaseProjectRef}.supabase.co:5432/postgres`,
  PAYLOAD_SECRET: "secret",
  VERCEL_ENV: "preview",
};

test("accepts only the approved Preview database and Blob store", () => {
  assert.doesNotThrow(() => assertPreviewImportEnvironment(validEnvironment));
  assert.throws(
    () =>
      assertPreviewImportEnvironment({
        ...validEnvironment,
        DATABASE_URL:
          "postgresql://postgres:secret@db.otherproject.supabase.co:5432/postgres",
      }),
    /refuses Supabase project otherproject/,
  );
  assert.throws(
    () =>
      assertPreviewImportEnvironment({
        ...validEnvironment,
        BLOB_READ_WRITE_TOKEN: "vercel_blob_rw_otherstore_secret",
      }),
    /refuses Vercel Blob store otherstore/,
  );
});

test("requires an actual Preview environment", () => {
  assert.throws(
    () =>
      assertPreviewImportEnvironment({
        ...validEnvironment,
        VERCEL_ENV: "production",
      }),
    /VERCEL_ENV=preview/,
  );
});

test("recognizes direct and pooled Supabase identities", () => {
  assert.equal(
    getSupabaseProjectRef(
      `postgresql://postgres:secret@db.${previewSupabaseProjectRef}.supabase.co:5432/postgres`,
    ),
    previewSupabaseProjectRef,
  );
  assert.equal(
    getSupabaseProjectRef(
      `postgresql://postgres.${previewSupabaseProjectRef}:secret@aws-0-us-east-1.pooler.supabase.com:6543/postgres`,
    ),
    previewSupabaseProjectRef,
  );
});

test("accepts only finalized or resumable matching import hashes", () => {
  assert.equal(matchesImportHash("expected", "expected"), true);
  assert.equal(matchesImportHash("pending:expected", "expected"), true);
  assert.equal(matchesImportHash("different", "expected"), false);
  assert.equal(matchesImportHash(undefined, "expected"), false);
});

test("unpublishes localized Property status across all locales", async () => {
  const publicationSource = await readFile(
    new URL("./manage-property-publication.ts", import.meta.url),
    "utf8",
  );

  assert.equal(
    publicationSource.match(/unpublishAllLocales: true/g)?.length,
    1,
  );
});
