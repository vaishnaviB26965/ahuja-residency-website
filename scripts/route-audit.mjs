import { glob, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { getPostSlugFromPath } from "../src/cms/post-routes.ts";
import { getPropertyIdentityFromPath } from "../src/cms/property-routes.ts";
import { getWebStorySlugFromPath } from "../src/cms/web-story-routes.ts";
import {
  hotelCities,
  serviceApartmentCities,
} from "../src/content/property-cities.ts";
import { parsePublicRouteManifest } from "../src/i18n/public-route-manifest.server.mjs";
import { localizedPath } from "../src/i18n/public-urls.mjs";

const frontendRoot = resolve("src/app/(frontend)/[locale]");
const webStoriesRoot = resolve("src/app/(web-stories)");
const manifestPath = resolve("src/i18n/public-routes.txt");
const noindexPaths = new Set([
  "/our-team/",
  "/blogs/search-listing/",
  "/booking-confirmation/",
  "/thank-you/",
]);
const redirectPaths = new Set(["/careers/", "/long-stays/"]);
const policySourcePaths = new Map([
  ["/long-stays/", resolve("src/app/(frontend)/[locale]/long-stays/page.tsx")],
  ["/our-team/", resolve("src/app/(frontend)/[locale]/our-team/page.tsx")],
  [
    "/blogs/search-listing/",
    resolve(
      "src/app/(frontend)/[locale]/blogs/search-listing/page.tsx",
    ),
  ],
  [
    "/booking-confirmation/",
    resolve("src/app/(frontend)/[locale]/booking-confirmation/page.tsx"),
  ],
  [
    "/careers/",
    resolve("src/app/(frontend)/[locale]/careers/page.tsx"),
  ],
  [
    "/thank-you/",
    resolve("src/app/(frontend)/[locale]/thank-you/page.tsx"),
  ],
]);

export function routePatternFromPageFile(pageFile) {
  const suffix = pageFile.endsWith("/route.ts")
    ? "/route.ts"
    : pageFile.endsWith("/page.tsx")
      ? "/page.tsx"
      : pageFile === "route.ts"
        ? "route.ts"
        : pageFile === "page.tsx"
          ? "page.tsx"
          : undefined;
  if (!suffix) {
    throw new Error(`Not a public App Router file: ${pageFile}`);
  }

  const directory =
    pageFile === suffix ? "" : pageFile.slice(0, -suffix.length);
  const segments = directory
    .split("/")
    .filter(Boolean)
    .filter((segment) => !(segment.startsWith("(") && segment.endsWith(")")));

  return segments.length === 0 ? "/" : `/${segments.join("/")}/`;
}

export function sourceImplementsPolicy(source, policy) {
  if (policy === "noindex") {
    return /\brobots\s*:\s*\{[^}]*\bindex\s*:\s*false\b[^}]*\}/s.test(
      source,
    );
  }

  if (policy === "redirect") {
    return /\b(?:redirect|permanentRedirect)\s*\(/.test(source);
  }

  return true;
}

export function sourceUsesLocalizedMetadata(source) {
  return /\bgetLocalizedPageMetadata\s*\(/.test(source);
}

export function sourceUsesEnglishOnlyMetadata(source) {
  return /\bgetEnglishOnlyPageMetadata\s*\(/.test(source);
}

export function validateRoutes(routes) {
  const errors = [];
  const paths = new Set();

  for (const route of routes) {
    if (
      route.policy !== "index" &&
      route.policy !== "index-en" &&
      route.policy !== "noindex" &&
      route.policy !== "redirect"
    ) {
      errors.push(`${route.path} has invalid route policy: ${route.policy}`);
    }

    if (
      !route.path.startsWith("/") ||
      (route.path !== "/" && !route.path.endsWith("/")) ||
      route.path.includes("//") ||
      /[?#\[\]]/.test(route.path) ||
      route.path === "/en/" ||
      route.path.startsWith("/en/") ||
      route.path === "/ja/" ||
      route.path.startsWith("/ja/")
    ) {
      errors.push(`${route.path} is not a canonical unprefixed route`);
    }

    if (paths.has(route.path)) {
      errors.push(`${route.path} is duplicated`);
    }
    paths.add(route.path);
  }

  for (const path of noindexPaths) {
    const route = routes.find((candidate) => candidate.path === path);
    if (!route) {
      errors.push(`${path} is missing from the route inventory`);
    } else if (route.policy !== "noindex") {
      errors.push(`${path} must remain noindex`);
    }
  }

  for (const path of redirectPaths) {
    const route = routes.find((candidate) => candidate.path === path);
    if (!route) {
      errors.push(`${path} is missing from the route inventory`);
    } else if (route.policy !== "redirect") {
      errors.push(`${path} must remain a redirect`);
    }
  }

  const japanesePaths = [];
  for (const { path } of routes) {
    try {
      japanesePaths.push(localizedPath(path, "ja"));
    } catch {
      // The route-specific error above is more useful than aborting validation.
    }
  }
  if (new Set(japanesePaths).size !== japanesePaths.length) {
    errors.push("Japanese route generation produced a duplicate path");
  }

  return errors;
}

async function validateImplementedPolicies(routes) {
  const errors = [];

  for (const route of routes.filter(({ policy }) =>
    policy === "noindex" || policy === "redirect"
  )) {
    const sourcePath = policySourcePaths.get(route.path);
    if (!sourcePath) {
      errors.push(`${route.path} has no implementation policy check`);
      continue;
    }

    const source = await readFile(sourcePath, "utf8");
    if (!sourceImplementsPolicy(source, route.policy)) {
      errors.push(
        `${route.path} does not implement its ${route.policy} route policy`,
      );
    }
  }

  return errors;
}

async function validateLocalizedMetadata() {
  const errors = [];

  for await (const pageFile of glob("**/page.tsx", { cwd: frontendRoot })) {
    const routePattern = routePatternFromPageFile(pageFile);
    if (redirectPaths.has(routePattern)) continue;

    const source = await readFile(resolve(frontendRoot, pageFile), "utf8");
    if (!sourceUsesLocalizedMetadata(source)) {
      errors.push(`${routePattern} does not use localized page metadata`);
    }
  }

  const propertyMetadataSource = await readFile(
    resolve(frontendRoot, "_components/PropertyPage.tsx"),
    "utf8",
  );
  if (!sourceUsesLocalizedMetadata(propertyMetadataSource)) {
    errors.push("Property details do not use localized page metadata");
  }

  const webStoryArchiveSource = await readFile(
    resolve(webStoriesRoot, "web-stories/page.tsx"),
    "utf8",
  );
  if (!sourceUsesEnglishOnlyMetadata(webStoryArchiveSource)) {
    errors.push("Web Stories archive does not use English-only metadata");
  }

  return errors;
}

export function formatManifest(routes) {
  const lines = [
    "# Generated by `pnpm route:manifest`; review and commit route changes.",
    "# `index` has English and Japanese paths; `index-en` is English-only.",
    `# ${routes.length} retained public route identities.`,
    ...routes.map(({ path, policy }) => `${policy}\t${path}`),
  ];

  return `${lines.join("\n")}\n`;
}

async function discoverRoutePatterns() {
  const pageFiles = [];
  for await (const pageFile of glob("**/page.tsx", { cwd: frontendRoot })) {
    pageFiles.push(pageFile);
  }
  for await (const routeFile of glob("web-stories/**/{page.tsx,route.ts}", {
    cwd: webStoriesRoot,
  })) {
    pageFiles.push(routeFile);
  }

  return [...new Set(pageFiles.map(routePatternFromPageFile))].sort();
}

async function concreteRoutes() {
  const [patterns, retainedManifest] = await Promise.all([
    discoverRoutePatterns(),
    readFile(manifestPath, "utf8"),
  ]);

  const retainedRoutes = parsePublicRouteManifest(retainedManifest);
  const properties = retainedRoutes.flatMap(
    ({ path, policy }) => {
      const property =
        policy === "index" ? getPropertyIdentityFromPath(path) : undefined;
      return property ? [property] : [];
    },
  );
  const postPaths = retainedRoutes.flatMap(({ path, policy }) =>
    policy === "index" && getPostSlugFromPath(path) ? [path] : [],
  );
  const webStoryPaths = retainedRoutes.flatMap(({ path, policy }) =>
    policy === "index-en" && getWebStorySlugFromPath(path) ? [path] : [],
  );
  const paginationPaths = retainedRoutes.flatMap(({ path, policy }) =>
    policy === "index" && /^\/blogs\/page\/[2-9][0-9]*\/$/.test(path)
      ? [path]
      : [],
  );

  const expansions = new Map([
    [
      "/hotels/[slug]/",
      [
        ...properties
          .filter(({ propertyType }) => propertyType === "hotel")
          .map(({ slug }) => `/hotels/${slug}/`),
        ...hotelCities.map(
          (city) => `/hotels/${city.toLowerCase()}/`,
        ),
      ],
    ],
    [
      "/service-apartments/[slug]/",
      [
        ...properties
          .filter(({ propertyType }) => propertyType === "service-apartment")
          .map(({ slug }) => `/service-apartments/${slug}/`),
        ...serviceApartmentCities.map(
          (city) => `/service-apartments/${city.toLowerCase()}/`,
        ),
      ],
    ],
    [
      "/blogs/[slug]/",
      postPaths,
    ],
    [
      "/blogs/page/[page]/",
      paginationPaths,
    ],
    [
      "/web-stories/[slug]/",
      webStoryPaths,
    ],
  ]);

  const dynamicPatterns = patterns.filter((path) => path.includes("["));
  const unhandledPatterns = dynamicPatterns.filter(
    (path) => !expansions.has(path),
  );
  const missingPatterns = [...expansions.keys()].filter(
    (path) => !dynamicPatterns.includes(path),
  );

  if (unhandledPatterns.length > 0 || missingPatterns.length > 0) {
    throw new Error(
      `Dynamic route expansion is incomplete: ${[
        ...unhandledPatterns,
        ...missingPatterns,
      ].join(", ")}`,
    );
  }

  const paths = [
    ...patterns.filter((path) => !path.includes("[")),
    ...[...expansions.values()].flat(),
  ].sort((left, right) => left.localeCompare(right));

  return paths.map((path) => ({
    path,
    policy: redirectPaths.has(path)
      ? "redirect"
      : noindexPaths.has(path)
        ? "noindex"
        : path === "/web-stories/" || path.startsWith("/web-stories/")
          ? "index-en"
          : "index",
  }));
}

async function main() {
  const routes = await concreteRoutes();
  const errors = [
    ...validateRoutes(routes),
    ...(await validateImplementedPolicies(routes)),
    ...(await validateLocalizedMetadata()),
  ];
  if (errors.length > 0) {
    throw new Error(errors.join("\n"));
  }

  const expectedManifest = formatManifest(routes);
  if (process.argv.includes("--write")) {
    await writeFile(manifestPath, expectedManifest);
    console.log(`Wrote ${routes.length} routes to src/i18n/public-routes.txt.`);
    return;
  }

  const currentManifest = await readFile(manifestPath, "utf8");
  if (currentManifest !== expectedManifest) {
    throw new Error(
      "src/i18n/public-routes.txt is stale; run `pnpm route:manifest` and review the diff",
    );
  }

  console.log(
    `Route audit passed: ${routes.length} route identities have deterministic locale policies.`,
  );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  try {
    await main();
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error(`Route audit failed: ${detail}`);
    process.exitCode = 1;
  }
}
