import { readFile } from "node:fs/promises";
import path from "node:path";

import { canonicalPublicPath } from "./public-urls.mjs";

const manifestPath = path.join(
  process.cwd(),
  "src",
  "i18n",
  "public-routes.txt",
);
const routePolicies = new Set(["index", "index-en", "noindex", "redirect"]);

/**
 * @typedef {{path: string, policy: "index" | "index-en" | "noindex" | "redirect"}} PublicRoute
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
  return parsePublicRouteManifest(await readFile(manifestPath, "utf8"));
}
