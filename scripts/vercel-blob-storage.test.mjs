import assert from "node:assert/strict";
import test from "node:test";

import {
  getVercelBlobPublicHostname,
  getVercelBlobStoreId,
} from "../src/cms/vercel-blob.ts";

test("derives the exact public hostname from a Vercel Blob token", () => {
  const token = "vercel_blob_rw_Store123_Secret456";

  assert.equal(getVercelBlobStoreId(token), "store123");
  assert.equal(
    getVercelBlobPublicHostname(token),
    "store123.public.blob.vercel-storage.com",
  );
});

test("rejects values that are not Vercel Blob read-write tokens", () => {
  assert.throws(
    () => getVercelBlobPublicHostname("not-a-blob-token"),
    /BLOB_READ_WRITE_TOKEN has an invalid format/,
  );
});
