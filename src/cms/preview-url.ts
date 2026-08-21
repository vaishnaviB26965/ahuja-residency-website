export function getPreviewUrl(path: string | null) {
  if (!path) {
    return null;
  }

  return `/api/preview?${new URLSearchParams({ path }).toString()}`;
}
