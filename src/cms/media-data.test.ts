import assert from "node:assert/strict";
import test from "node:test";
import type { Media } from "../payload-types.ts";
import { mapCmsMedia } from "./media-data.ts";

test("keeps local review uploads local while resolving shared Blob media", () => {
  const previousHost = process.env.BLOB_PUBLIC_HOSTNAME;
  const previousToken = process.env.BLOB_READ_WRITE_TOKEN;
  process.env.BLOB_PUBLIC_HOSTNAME = "teststore.public.blob.vercel-storage.com";
  delete process.env.BLOB_READ_WRITE_TOKEN;
  const media = {
    filename: "room.webp",
    url: "/api/media/file/room.webp",
    alt: "A guest room",
  } as Media;
  try {
    assert.equal(
      mapCmsMedia({ ...media, prefix: "" }, "Local image").url,
      "/api/media/file/room.webp",
    );
    assert.equal(
      mapCmsMedia({ ...media, prefix: "media" }, "Shared image").url,
      "https://teststore.public.blob.vercel-storage.com/media/room.webp",
    );
  } finally {
    if (previousHost === undefined) delete process.env.BLOB_PUBLIC_HOSTNAME;
    else process.env.BLOB_PUBLIC_HOSTNAME = previousHost;
    if (previousToken === undefined) delete process.env.BLOB_READ_WRITE_TOKEN;
    else process.env.BLOB_READ_WRITE_TOKEN = previousToken;
  }
});
