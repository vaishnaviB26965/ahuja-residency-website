export type WebStoryIdentity = { slug: string };

const webStoryPathPattern =
  /^\/web-stories\/([a-z0-9]+(?:-[a-z0-9]+)*)\/$/;

export function getWebStoryPath(story: WebStoryIdentity) {
  return `/web-stories/${story.slug}/`;
}

export function getWebStorySlugFromPath(path: string) {
  return path.match(webStoryPathPattern)?.[1];
}

export function changesWebStoryIdentity(
  current: WebStoryIdentity,
  update: Partial<WebStoryIdentity>,
) {
  return update.slug !== undefined && update.slug !== current.slug;
}

export function getUnpublishedWebStoryPaths(
  routes: readonly { path: string }[],
  publishedStories: readonly WebStoryIdentity[],
) {
  const publishedPaths = new Set(publishedStories.map(getWebStoryPath));
  return routes.flatMap(({ path }) =>
    getWebStorySlugFromPath(path) && !publishedPaths.has(path) ? [path] : [],
  );
}
