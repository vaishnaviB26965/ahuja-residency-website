import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";

import {
  hostedMediaStoragePolicy,
  hostedMediaStoragePrefix,
} from "@/cms/media-storage-policy";
import {
  getVercelBlobPublicFileUrl,
  getVercelBlobStoreId,
} from "@/cms/vercel-blob";

export function getMediaStoragePlugin() {
  const token = getVercelBlobToken();

  return vercelBlobStorage({
    access: "public",
    addRandomSuffix: hostedMediaStoragePolicy.addRandomSuffix,
    alwaysInsertFields: true,
    clientUploads: hostedMediaStoragePolicy.clientUploads,
    collections: {
      media: {
        // Public Blob URLs do not need Payload's file proxy. Omitting that proxy
        // also prevents forged multipart descriptors from fetching Blob objects
        // before collection hooks run.
        disablePayloadAccessControl:
          hostedMediaStoragePolicy.disablePayloadAccessControl,
        generateFileURL: token
          ? ({ filename }) =>
              getVercelBlobPublicFileUrl(
                token,
                hostedMediaStoragePrefix,
                filename,
              )
          : undefined,
        prefix: hostedMediaStoragePrefix,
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
