import assert from "node:assert/strict";
import test from "node:test";

import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";

import { hostedMediaStoragePolicy } from "../src/cms/media-storage-policy.ts";

import {
  getVercelBlobImageHostname,
  getVercelBlobImageUrl,
  getVercelBlobPublicFileUrl,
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

test("allows read-only local rendering for one validated Blob hostname", () => {
  assert.equal(
    getVercelBlobImageHostname({
      BLOB_PUBLIC_HOSTNAME: "Store123.public.blob.vercel-storage.com",
    }),
    "store123.public.blob.vercel-storage.com",
  );
  assert.equal(
    getVercelBlobImageHostname({
      BLOB_READ_WRITE_TOKEN: "vercel_blob_rw_Store123_Secret456",
    }),
    "store123.public.blob.vercel-storage.com",
  );
  assert.throws(
    () =>
      getVercelBlobImageHostname({
        BLOB_PUBLIC_HOSTNAME: "https://store123.public.blob.vercel-storage.com",
      }),
    /must be a Vercel Blob public hostname/,
  );
  assert.throws(
    () =>
      getVercelBlobImageHostname({
        BLOB_PUBLIC_HOSTNAME:
          "other.public.blob.vercel-storage.com",
        BLOB_READ_WRITE_TOKEN: "vercel_blob_rw_Store123_Secret456",
      }),
    /must identify the BLOB_READ_WRITE_TOKEN store/,
  );
});

test("builds a direct public Media object URL", () => {
  assert.equal(
    getVercelBlobPublicFileUrl(
      "vercel_blob_rw_Store123_Secret456",
      "media",
      "guest room.jpg",
    ),
    "https://store123.public.blob.vercel-storage.com/media/guest%20room.jpg",
  );
  assert.equal(
    getVercelBlobImageUrl("media", "guest room.jpg", {
      BLOB_PUBLIC_HOSTNAME: "store123.public.blob.vercel-storage.com",
    }),
    "https://store123.public.blob.vercel-storage.com/media/guest%20room.jpg",
  );
});

test("installs neither a client-upload route nor a pre-hook file proxy", () => {
  const plugin = vercelBlobStorage({
    access: "public",
    addRandomSuffix: hostedMediaStoragePolicy.addRandomSuffix,
    clientUploads: hostedMediaStoragePolicy.clientUploads,
    collections: {
      media: {
        disablePayloadAccessControl:
          hostedMediaStoragePolicy.disablePayloadAccessControl,
      },
    },
    enabled: true,
    token: "vercel_blob_rw_Store123_Secret456",
  });
  const config = plugin({
    collections: [{ fields: [], slug: "media", upload: true }],
    endpoints: [],
  });
  const media = config.collections?.find(
    (collection) => collection.slug === "media",
  );

  assert.deepEqual(config.endpoints, []);
  assert.deepEqual(media?.upload?.handlers, []);
});

test("rejects values that are not Vercel Blob read-write tokens", () => {
  assert.throws(
    () => getVercelBlobPublicHostname("not-a-blob-token"),
    /BLOB_READ_WRITE_TOKEN has an invalid format/,
  );
});
