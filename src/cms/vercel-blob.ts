const tokenPattern = /^vercel_blob_rw_([a-z\d]+)_[a-z\d]+$/i;

export function getVercelBlobStoreId(token: string) {
  const storeId = token.match(tokenPattern)?.[1];

  if (!storeId) {
    throw new Error("BLOB_READ_WRITE_TOKEN has an invalid format");
  }

  return storeId.toLowerCase();
}

export function getVercelBlobPublicHostname(token: string) {
  return `${getVercelBlobStoreId(token)}.public.blob.vercel-storage.com`;
}

export function getVercelBlobPublicFileUrl(
  token: string,
  prefix: string,
  filename: string,
) {
  return `https://${getVercelBlobPublicHostname(token)}/${prefix}/${encodeURIComponent(filename)}`;
}
