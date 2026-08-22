import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";

import { getVercelBlobStoreId } from "@/cms/vercel-blob";

export function getMediaStoragePlugin() {
  const token = getVercelBlobToken();

  return vercelBlobStorage({
    access: "public",
    alwaysInsertFields: true,
    clientUploads: token
      ? {
          access: ({ req }) => Boolean(req.user),
        }
      : false,
    collections: {
      media: {
        disablePayloadAccessControl: true,
        prefix: "media",
      },
    },
    enabled: Boolean(token),
    token,
  });
}

function getVercelBlobToken() {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();

  if (!token && process.env.VERCEL === "1" && process.env.VERCEL_DEPLOYMENT_ID) {
    throw new Error(
      "BLOB_READ_WRITE_TOKEN must be set for hosted media storage",
    );
  }

  if (token) {
    getVercelBlobStoreId(token);
  }

  return token || undefined;
}
