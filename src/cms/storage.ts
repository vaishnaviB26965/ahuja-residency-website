import { s3Storage } from "@payloadcms/storage-s3";

const r2EnvironmentVariables = [
  "R2_BUCKET",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_ENDPOINT",
  "R2_PUBLIC_URL",
] as const;

type R2EnvironmentVariable = (typeof r2EnvironmentVariables)[number];

type R2Configuration = Record<R2EnvironmentVariable, string>;

export function getMediaStoragePlugin() {
  const r2 = readR2Configuration();

  return s3Storage({
    alwaysInsertFields: true,
    bucket: r2?.R2_BUCKET ?? "local-development",
    clientUploads: r2
      ? {
          access: ({ req }) => Boolean(req.user),
        }
      : false,
    collections: {
      media: r2
        ? {
            disablePayloadAccessControl: true,
            generateFileURL: ({
              filename,
              prefix,
            }: {
              filename: string;
              prefix?: string;
            }) => {
              const key = prefix ? `${prefix}/${filename}` : filename;
              const encodedKey = key
                .split("/")
                .map((segment) => encodeURIComponent(segment))
                .join("/");

              return `${r2.R2_PUBLIC_URL}/${encodedKey}`;
            },
            prefix: "media",
          }
        : {
            prefix: "media",
          },
    },
    config: r2
      ? {
          credentials: {
            accessKeyId: r2.R2_ACCESS_KEY_ID,
            secretAccessKey: r2.R2_SECRET_ACCESS_KEY,
          },
          endpoint: r2.R2_ENDPOINT,
          forcePathStyle: true,
          region: "auto",
        }
      : {
          region: "auto",
        },
    enabled: Boolean(r2),
  });
}

function readR2Configuration(): R2Configuration | null {
  const configured = r2EnvironmentVariables.filter(
    (name) => process.env[name]?.trim(),
  );

  if (configured.length === 0) {
    if (process.env.VERCEL === "1" && process.env.VERCEL_DEPLOYMENT_ID) {
      throw new Error(
        `${r2EnvironmentVariables.join(", ")} must be set for hosted media storage`,
      );
    }

    return null;
  }

  if (configured.length !== r2EnvironmentVariables.length) {
    const missing = r2EnvironmentVariables.filter(
      (name) => !process.env[name]?.trim(),
    );
    throw new Error(`Incomplete R2 configuration; missing ${missing.join(", ")}`);
  }

  const values = Object.fromEntries(
    r2EnvironmentVariables.map((name) => [name, process.env[name]!.trim()]),
  ) as R2Configuration;

  values.R2_ENDPOINT = normalizeHttpsUrl(values.R2_ENDPOINT, "R2_ENDPOINT");
  values.R2_PUBLIC_URL = normalizeHttpsUrl(
    values.R2_PUBLIC_URL,
    "R2_PUBLIC_URL",
  );

  return values;
}

function normalizeHttpsUrl(value: string, name: R2EnvironmentVariable) {
  const url = new URL(value);

  if (url.protocol !== "https:") {
    throw new Error(`${name} must use HTTPS`);
  }

  url.pathname = url.pathname.replace(/\/+$/, "");
  return url.href.replace(/\/$/, "");
}
