import "server-only";

import { getPostSlugFromPath } from "@/cms/post-routes";
import { readPublicRouteManifest } from "./public-route-manifest.server.mjs";

let postSlugsPromise: Promise<string[]> | undefined;

export function readPublicPostSlugs() {
  postSlugsPromise ??= readPublicRouteManifest().then((routes) =>
    routes.flatMap(({ path, policy }) => {
      const slug = policy === "index" ? getPostSlugFromPath(path) : undefined;
      return slug ? [slug] : [];
    }),
  );

  return postSlugsPromise;
}

export async function isPublicPostSlug(slug: string) {
  return (await readPublicPostSlugs()).includes(slug);
}
