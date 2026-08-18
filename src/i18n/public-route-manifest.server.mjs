import { readFile } from "node:fs/promises";

import { canonicalPublicPath } from "./public-urls.mjs";

const manifestUrl = new URL("./public-routes.txt", import.meta.url);
const routePolicies = new Set(["index", "noindex", "redirect"]);

/**
 * @typedef {{path: string, policy: "index" | "noindex" | "redirect"}} PublicRoute
 */

/**
 * @param {string} source
 * @returns {PublicRoute[]}
 */
export function parsePublicRouteManifest(source) {
  return source
    .split("\n")
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const [policy, path, extra] = line.split("\t");
      if (extra !== undefined || !routePolicies.has(policy)) {
        throw new Error(`Invalid public route manifest entry: ${line}`);
      }
      if (canonicalPublicPath(path) !== path) {
        throw new Error(`Non-canonical public route manifest path: ${path}`);
      }

      return { path, policy };
    });
}

export async function readPublicRouteManifest() {
  return parsePublicRouteManifest(await readFile(manifestUrl, "utf8"));
}
