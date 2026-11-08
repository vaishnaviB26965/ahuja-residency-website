/** Retire comparison bookmarks without discarding guest search or attribution. */
export function getDesignQueryRedirect(
  pathname: string,
  search: string,
): string | undefined {
  const params = new URLSearchParams(search);
  if (!params.has("design")) return undefined;
  params.delete("design");
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ""}`;
}
