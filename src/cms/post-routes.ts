export type PostIdentity = {
  postType: "blog" | "news";
  slug: string;
};

type PostIdentityUpdate = Partial<PostIdentity>;

const postPathPattern = /^\/blogs\/([a-z0-9]+(?:-[a-z0-9]+)*)\/$/;

export function getPostPath(post: Pick<PostIdentity, "slug">) {
  return `/blogs/${post.slug}/`;
}

export function getPostSlugFromPath(path: string) {
  const match = path.match(postPathPattern);
  if (!match || ["news", "search-listing", "page"].includes(match[1])) {
    return;
  }

  return match[1];
}

/** Keep retained route policies while including newly published editorial records. */
export function includePublishedPostRoutes<T extends { path: string; policy: string }>(
  routes: readonly T[], publishedPosts: readonly Pick<PostIdentity, "slug">[],
): (T | { path: string; policy: "index" })[] {
  const known = new Set(routes.map(route => route.path));
  const additional = publishedPosts.flatMap(post => {
    const path = getPostPath(post);
    if (!getPostSlugFromPath(path) || known.has(path)) return [];
    known.add(path);
    return [{ path, policy: "index" as const }];
  });
  return [...routes, ...additional];
}

export function changesPostIdentity(
  current: PostIdentity,
  update: PostIdentityUpdate,
) {
  return (
    (update.slug !== undefined && update.slug !== current.slug) ||
    (update.postType !== undefined && update.postType !== current.postType)
  );
}

export function getUnpublishedPostPaths(
  routes: readonly { path: string }[],
  publishedPosts: readonly Pick<PostIdentity, "slug">[],
) {
  const publishedPaths = new Set(publishedPosts.map(getPostPath));

  return routes.flatMap(({ path }) =>
    getPostSlugFromPath(path) && !publishedPaths.has(path) ? [path] : [],
  );
}
