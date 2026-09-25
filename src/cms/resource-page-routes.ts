export const resourcePageKeys = [
  "our-gallery",
  "faqs",
  "testimonials",
  "long-stays",
] as const;

export type ResourcePageKey = (typeof resourcePageKeys)[number];

const resourcePagePaths: Record<ResourcePageKey, string> = {
  faqs: "/faqs/",
  "long-stays": "/long-stays/",
  "our-gallery": "/our-gallery/",
  testimonials: "/testimonials/",
};

export function getResourcePagePath(pageKey: ResourcePageKey) {
  return resourcePagePaths[pageKey];
}

export function isResourcePageKey(value: unknown): value is ResourcePageKey {
  return (
    typeof value === "string" &&
    resourcePageKeys.includes(value as ResourcePageKey)
  );
}

export function changesResourcePageIdentity(
  current: { pageKey: ResourcePageKey },
  update: { pageKey?: ResourcePageKey },
) {
  return update.pageKey !== undefined && update.pageKey !== current.pageKey;
}

export function getUnpublishedResourcePagePaths(
  routes: readonly { path: string }[],
  publishedPages: readonly { pageKey: ResourcePageKey }[],
) {
  const publicPaths = new Set(
    publishedPages.map(({ pageKey }) => getResourcePagePath(pageKey)),
  );
  const resourcePaths = new Set(resourcePageKeys.map(getResourcePagePath));

  return routes.flatMap(({ path }) =>
    resourcePaths.has(path) && !publicPaths.has(path) ? [path] : [],
  );
}
