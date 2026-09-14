import type { Media } from "../payload-types.ts";
import { hostedMediaStoragePrefix } from "./media-storage-policy.ts";
import { getVercelBlobImageUrl } from "./vercel-blob.ts";

export type PublicImage = {
  alt: string;
  focalX?: number;
  focalY?: number;
  url: string;
};

export function mapCmsMedia(
  value: number | Media,
  label: string,
): PublicImage {
  if (typeof value === "number") {
    throw new Error(`${label} relationship was not populated`);
  }

  // Local uploads have no Blob prefix, even when this preview also reads shared media.
  const url =
    (value.filename && value.prefix !== ""
      ? getVercelBlobImageUrl(hostedMediaStoragePrefix, value.filename)
      : undefined) ?? value.url?.trim();
  if (!url) {
    throw new Error(`${label} is missing its public URL`);
  }

  return {
    alt: value.decorative ? "" : (value.alt?.trim() ?? ""),
    ...(typeof value.focalX === "number" && typeof value.focalY === "number"
      ? { focalX: value.focalX, focalY: value.focalY }
      : {}),
    url,
  };
}
