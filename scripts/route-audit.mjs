import { glob, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

import { localizedPath } from "../src/i18n/public-urls.mjs";

const frontendRoot = resolve("src/app/(frontend)/[locale]");
const manifestPath = resolve("src/i18n/public-routes.txt");
const noindexPaths = new Set([
  "/blogs/search-listing/",
  "/booking-confirmation/",
  "/thank-you/",
]);
const redirectPaths = new Set(["/careers/"]);
const policySourcePaths = new Map([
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
  if (pageFile !== "page.tsx" && !pageFile.endsWith("/page.tsx")) {
    throw new Error(`Not an App Router page file: ${pageFile}`);
  }

  const directory =
    pageFile === "page.tsx" ? "" : pageFile.slice(0, -"/page.tsx".length);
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
    return /\bredirect\s*\(/.test(source);
  }

  return true;
}

export function sourceUsesLocalizedMetadata(source) {
  return /\bgetLocalizedPageMetadata\s*\(/.test(source);
}

export function validateRoutes(routes) {
  const errors = [];
  const paths = new Set();

  for (const route of routes) {
    if (
      route.policy !== "index" &&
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

  for (const route of routes.filter(({ policy }) => policy !== "index")) {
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

  return errors;
}

export function formatManifest(routes) {
  const lines = [
    "# Generated by `pnpm route:manifest`; review and commit route changes.",
    "# English uses each unprefixed path; Japanese uses the same path below /ja.",
    `# ${routes.length} retained public route identities.`,
    ...routes.map(({ path, policy }) => `${policy}\t${path}`),
  ];

  return `${lines.join("\n")}\n`;
}

async function readJson(path) {
  return JSON.parse(await readFile(path, "utf8"));
}

async function discoverRoutePatterns() {
  const pageFiles = [];
  for await (const pageFile of glob("**/page.tsx", { cwd: frontendRoot })) {
    pageFiles.push(pageFile);
  }

  return [...new Set(pageFiles.map(routePatternFromPageFile))].sort();
}

async function concreteRoutes() {
  const [patterns, propertySnapshot, propertyOwnership, blogPreviews, newsContent, hotelData, apartmentData, pagination] =
    await Promise.all([
      discoverRoutePatterns(),
      readJson(
        resolve(
          "src/app/(frontend)/[locale]/_data/property-content.generated.json",
        ),
      ),
      import(
        pathToFileURL(resolve("src/cms/property-ownership.ts")).href
      ),
      readJson(
        resolve(
          "src/content/blog-previews/en.json",
        ),
      ),
      readJson(
        resolve(
          "src/content/news-posts/en.json",
        ),
      ),
      import(
        pathToFileURL(
          resolve("src/app/(frontend)/[locale]/hotels/data.ts"),
        ).href
      ),
      import(
        pathToFileURL(
          resolve("src/app/(frontend)/[locale]/service-apartments/data.ts"),
        ).href
      ),
      import(
        pathToFileURL(
          resolve("src/app/(frontend)/[locale]/blogs/pagination.ts"),
        ).href
      ),
    ]);

  const properties = [
    ...propertySnapshot.properties,
    ...propertyOwnership.cmsOwnedProperties,
  ];
  const newsPosts = newsContent.posts;
  if (!Array.isArray(properties) || !Array.isArray(blogPreviews) || !Array.isArray(newsPosts)) {
    throw new Error("A route content source is not an array");
  }

  const expansions = new Map([
    [
      "/hotels/[slug]/",
      [
        ...properties
          .filter(({ propertyType }) => propertyType === "hotel")
          .map(({ slug }) => `/hotels/${slug}/`),
        ...hotelData.hotelCities.map(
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
        ...apartmentData.serviceApartmentCities.map(
          (city) => `/service-apartments/${city.toLowerCase()}/`,
        ),
      ],
    ],
    [
      "/blogs/[slug]/",
      [...blogPreviews, ...newsPosts].map(({ slug }) => `/blogs/${slug}/`),
    ],
    [
      "/blogs/page/[page]/",
      Array.from(
        {
          length:
            Math.ceil(blogPreviews.length / pagination.BLOG_POSTS_PER_PAGE) - 1,
        },
        (_, index) => `/blogs/page/${index + 2}/`,
      ),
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
    `Route audit passed: ${routes.length} route identities have deterministic English and Japanese paths.`,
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
