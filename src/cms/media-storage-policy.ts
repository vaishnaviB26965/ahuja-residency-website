import { isDeepStrictEqual } from "node:util";

export const hostedMediaStoragePolicy = {
  addRandomSuffix: true,
  clientUploads: false,
  disablePayloadAccessControl: true,
  pasteURL: false,
} as const;

export const hostedMediaStoragePrefix = "media";
export const mediaBrowserUploadMaxBytes = 4_000_000;

const hostedMediaCreateControlledFields = [
  "filename",
  "filesize",
  "height",
  "mimeType",
  "prefix",
  "sizes",
  "url",
  "width",
] as const;

const hostedMediaUpdateControlledFields = [
  ...hostedMediaCreateControlledFields,
  "focalX",
  "focalY",
] as const;

type HostedMediaOperation = "create" | "update";

type HostedMediaOperationInput = {
  hasClientUploadContext: boolean;
  hasFile: boolean;
  hasUploadEdits: boolean;
  operation: HostedMediaOperation;
};

export function getHostedMediaOperationBlockReason({
  hasClientUploadContext,
  hasFile,
  hasUploadEdits,
  operation,
}: HostedMediaOperationInput) {
  if (hasClientUploadContext) {
    return "direct-client-upload" as const;
  }

  if (operation === "create" && !hasFile) {
    return "missing-direct-file" as const;
  }

  if (operation === "update" && (hasFile || hasUploadEdits)) {
    return "file-replacement" as const;
  }

  return null;
}

export function hasHostedMediaUploadEdits(query: unknown) {
  return (
    isRecord(query) &&
    "uploadEdits" in query &&
    query.uploadEdits !== null &&
    query.uploadEdits !== undefined
  );
}

export function hasHostedMediaClientUploadDescriptor(file: unknown) {
  return isRecord(file) && "clientUploadContext" in file;
}

export function isCloudStorageMetadataUpdate(context: unknown) {
  return isRecord(context) && context.skipCloudStorage === true;
}

export function sanitizeHostedMediaCreateData(
  data: Record<string, unknown>,
) {
  const sanitized = { ...data };

  for (const field of hostedMediaCreateControlledFields) {
    delete sanitized[field];
  }

  return sanitized;
}

export function hasHostedMediaControlledUpdateData(
  data: Record<string, unknown>,
) {
  return hostedMediaUpdateControlledFields.some((field) => field in data);
}

export function sanitizeHostedMediaUpdateData(
  data: Record<string, unknown>,
  original: Record<string, unknown>,
) {
  const sanitized = { ...data };

  for (const field of hostedMediaUpdateControlledFields) {
    if (!(field in sanitized)) {
      continue;
    }

    if (!sameValue(sanitized[field], original[field])) {
      return null;
    }

    delete sanitized[field];
  }

  return sanitized;
}

export function usesHostedMediaStorage(
  token = process.env.BLOB_READ_WRITE_TOKEN,
) {
  return Boolean(token?.trim());
}

export function shouldBlockHostedMediaDestruction(
  token = process.env.BLOB_READ_WRITE_TOKEN,
) {
  return usesHostedMediaStorage(token);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function sameValue(left: unknown, right: unknown) {
  return isDeepStrictEqual(left, right);
}
