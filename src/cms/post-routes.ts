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
  if (!match || match[1] === "news" || match[1] === "search-listing") {
    return;
  }

  return match[1];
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
