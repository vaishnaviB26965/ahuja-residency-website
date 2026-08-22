import assert from "node:assert/strict";
import test from "node:test";

import {
  getHostedMediaOperationBlockReason,
  hasHostedMediaClientUploadDescriptor,
  hasHostedMediaControlledUpdateData,
  hasHostedMediaUploadEdits,
  hostedMediaStoragePolicy,
  isCloudStorageMetadataUpdate,
  mediaBrowserUploadMaxBytes,
  sanitizeHostedMediaCreateData,
  sanitizeHostedMediaUpdateData,
  shouldBlockHostedMediaDestruction,
  usesHostedMediaStorage,
} from "../src/cms/media-storage-policy.ts";

test("keeps hosted browser uploads inside the Payload media boundary", () => {
  assert.deepEqual(hostedMediaStoragePolicy, {
    addRandomSuffix: true,
    clientUploads: false,
    disablePayloadAccessControl: true,
    pasteURL: false,
  });
});

test("caps browser uploads below the hosted request limit", () => {
  assert.equal(mediaBrowserUploadMaxBytes, 4_000_000);
});

test("recognizes hosted storage only when a Blob token is present", () => {
  assert.equal(usesHostedMediaStorage(""), false);
  assert.equal(usesHostedMediaStorage("   "), false);
  assert.equal(usesHostedMediaStorage("vercel_blob_rw_store_token"), true);
  assert.equal(shouldBlockHostedMediaDestruction(""), false);
  assert.equal(
    shouldBlockHostedMediaDestruction("vercel_blob_rw_store_token"),
    true,
  );
});

test("blocks no-file creates, direct client uploads, and replacements", () => {
  assert.equal(
    getHostedMediaOperationBlockReason({
      hasClientUploadContext: false,
      hasFile: false,
      hasUploadEdits: false,
      operation: "create",
    }),
    "missing-direct-file",
  );
  assert.equal(
    getHostedMediaOperationBlockReason({
      hasClientUploadContext: true,
      hasFile: true,
      hasUploadEdits: false,
      operation: "create",
    }),
    "direct-client-upload",
  );
  assert.equal(
    getHostedMediaOperationBlockReason({
      hasClientUploadContext: false,
      hasFile: false,
      hasUploadEdits: true,
      operation: "update",
    }),
    "file-replacement",
  );
  assert.equal(
    getHostedMediaOperationBlockReason({
      hasClientUploadContext: false,
      hasFile: true,
      hasUploadEdits: false,
      operation: "update",
    }),
    "file-replacement",
  );
});

test("detects client-upload descriptors by transport shape", () => {
  assert.equal(hasHostedMediaClientUploadDescriptor(undefined), false);
  assert.equal(hasHostedMediaClientUploadDescriptor({ name: "room.jpg" }), false);
  assert.equal(
    hasHostedMediaClientUploadDescriptor({
      clientUploadContext: undefined,
      name: "room.jpg",
    }),
    true,
  );
});

test("removes forged create metadata before Payload can fetch a URL", () => {
  assert.deepEqual(
    sanitizeHostedMediaCreateData({
      alt: "Approved alt",
      filename: "forged.jpg",
      prefix: "forged",
      url: "http://127.0.0.1/private",
    }),
    { alt: "Approved alt" },
  );
});

test("recognizes only the adapter-owned metadata persistence context", () => {
  assert.equal(isCloudStorageMetadataUpdate(undefined), false);
  assert.equal(isCloudStorageMetadataUpdate({ skipCloudStorage: false }), false);
  assert.equal(isCloudStorageMetadataUpdate({ skipCloudStorage: true }), true);
});

test("allows unchanged file metadata but rejects mutations before update", () => {
  const original = {
    filename: "approved.jpg",
    focalX: 50,
    focalY: 50,
    prefix: "media",
    url: "https://store.public.blob.vercel-storage.com/media/approved.jpg",
  };
  const unchanged = {
    alt: "Updated alt",
    ...original,
  };

  assert.equal(hasHostedMediaControlledUpdateData(unchanged), true);
  assert.equal(hasHostedMediaUploadEdits({ uploadEdits: {} }), true);
  assert.deepEqual(sanitizeHostedMediaUpdateData(unchanged, original), {
    alt: "Updated alt",
  });
  assert.equal(
    sanitizeHostedMediaUpdateData(
      { ...unchanged, url: "http://127.0.0.1/private" },
      original,
    ),
    null,
  );
});
