import { getVercelBlobStoreId } from "./vercel-blob.ts";

export const previewSupabaseProjectRef = "qxxilaxnebqulmqqlrpd";
export const previewVercelBlobStoreId = "szzzqg36h065fkow";

export function matchesImportHash(
  existingHash: string | undefined,
  expectedHash: string,
) {
  return (
    existingHash === expectedHash || existingHash === `pending:${expectedHash}`
  );
}

export function assertPreviewImportEnvironment(
  environment: NodeJS.ProcessEnv = process.env,
) {
  const connectionString = environment.DATABASE_URL;
  if (!connectionString) {
    throw new Error("Preview apply requires DATABASE_URL.");
  }
  if (environment.VERCEL_ENV !== "preview") {
    throw new Error("Preview apply requires VERCEL_ENV=preview.");
  }
  if (!environment.PAYLOAD_SECRET?.trim()) {
    throw new Error("Preview apply requires PAYLOAD_SECRET.");
  }
  const blobToken = environment.BLOB_READ_WRITE_TOKEN?.trim();
  if (!blobToken) {
    throw new Error("Preview apply requires BLOB_READ_WRITE_TOKEN.");
  }

  const projectRef = getSupabaseProjectRef(connectionString);
  if (projectRef !== previewSupabaseProjectRef) {
    throw new Error(
      `Preview apply refuses Supabase project ${projectRef ?? "unknown"}.`,
    );
  }
  const storeId = getVercelBlobStoreId(blobToken);
  if (storeId !== previewVercelBlobStoreId) {
    throw new Error(`Preview apply refuses Vercel Blob store ${storeId}.`);
  }
}

export function getSupabaseProjectRef(connectionString: string) {
  const url = new URL(connectionString);
  const directMatch = url.hostname.match(/^db\.([a-z\d]+)\.supabase\.co$/i);
  if (directMatch?.[1]) {
    return directMatch[1].toLowerCase();
  }

  const username = decodeURIComponent(url.username);
  const poolerMatch = username.match(/^postgres\.([a-z\d]+)$/i);
  return poolerMatch?.[1]?.toLowerCase();
}
