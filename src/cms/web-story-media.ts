export type WebStoryAssetKind =
  | "landscape poster"
  | "portrait poster"
  | "publisher logo"
  | "square poster";

export function getWebStoryAssetDimensionError(
  kind: WebStoryAssetKind,
  media: { height?: null | number; width?: null | number },
) {
  const height = media.height ?? 0;
  const width = media.width ?? 0;
  if (height <= 0 || width <= 0) return `${kind} dimensions are missing.`;

  if (kind === "publisher logo" && (height < 96 || width < 96)) {
    return "publisher logo must be at least 96 by 96 pixels.";
  }

  const expectedRatio =
    kind === "portrait poster" ? 3 / 4 : kind === "landscape poster" ? 4 / 3 : 1;
  if (Math.abs(width / height - expectedRatio) > 0.01) {
    return `${kind} has the wrong aspect ratio.`;
  }
  if (kind === "publisher logo") return undefined;

  const minimum =
    kind === "portrait poster"
      ? { height: 853, width: 640 }
      : kind === "landscape poster"
        ? { height: 640, width: 853 }
        : { height: 640, width: 640 };
  if (height < minimum.height || width < minimum.width) {
    return `${kind} must be at least ${minimum.width} by ${minimum.height} pixels.`;
  }
  return undefined;
}
