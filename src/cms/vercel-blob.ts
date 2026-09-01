const tokenPattern = /^vercel_blob_rw_([a-z\d]+)_[a-z\d]+$/i;
const publicHostnamePattern =
  /^[a-z\d]+\.public\.blob\.vercel-storage\.com$/i;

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

export function getVercelBlobImageHostname(
  environment: Readonly<Record<string, string | undefined>> = process.env,
) {
  const token = environment.BLOB_READ_WRITE_TOKEN?.trim();
  const configured = environment.BLOB_PUBLIC_HOSTNAME?.trim().toLowerCase();
  const tokenHostname = token ? getVercelBlobPublicHostname(token) : undefined;

  if (configured && !publicHostnamePattern.test(configured)) {
    throw new Error("BLOB_PUBLIC_HOSTNAME must be a Vercel Blob public hostname");
  }

  if (configured && tokenHostname && configured !== tokenHostname) {
    throw new Error(
      "BLOB_PUBLIC_HOSTNAME must identify the BLOB_READ_WRITE_TOKEN store",
    );
  }

  return tokenHostname ?? configured;
}

export function getVercelBlobPublicFileUrl(
  token: string,
  prefix: string,
  filename: string,
) {
  return `https://${getVercelBlobPublicHostname(token)}/${prefix}/${encodeURIComponent(filename)}`;
}

export function getVercelBlobImageUrl(
  prefix: string,
  filename: string,
  environment: Readonly<Record<string, string | undefined>> = process.env,
) {
  const hostname = getVercelBlobImageHostname(environment);
  return hostname
    ? `https://${hostname}/${prefix}/${encodeURIComponent(filename)}`
    : undefined;
}
