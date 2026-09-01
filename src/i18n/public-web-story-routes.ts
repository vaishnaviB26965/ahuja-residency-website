import "server-only";

import { getWebStorySlugFromPath } from "@/cms/web-story-routes";
import { readPublicRouteManifest } from "./public-route-manifest.server.mjs";

let webStorySlugsPromise: Promise<string[]> | undefined;

export function readPublicWebStorySlugs() {
  webStorySlugsPromise ??= readPublicRouteManifest().then((routes) =>
    routes.flatMap(({ path, policy }) => {
      const slug =
        policy === "index-en" ? getWebStorySlugFromPath(path) : undefined;
      return slug ? [slug] : [];
    }),
  );

  return webStorySlugsPromise;
}
