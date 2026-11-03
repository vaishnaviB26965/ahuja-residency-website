import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import nextConfig from "../next.config.ts";
import {
  getPostSlugFromPath,
  getUnpublishedPostPaths,
} from "../src/cms/post-routes.ts";
import { getPropertyIdentityFromPath } from "../src/cms/property-routes.ts";
import {
  getUnpublishedWebStoryPaths,
  getWebStorySlugFromPath,
} from "../src/cms/web-story-routes.ts";
import {
  getLegacyTestimonialDestination,
  legacyTestimonialRedirectCount,
} from "../src/i18n/legacy-testimonial-redirects.ts";
import {
  canonicalEnglishWebStoryLocation,
  canonicalPublicPath,
  localizedAbsoluteUrl,
  localizedAlternates,
  localizedPath,
  unprefixedEnglishLocation,
} from "../src/i18n/public-urls.mjs";
import { parsePublicRouteManifest } from "../src/i18n/public-route-manifest.server.mjs";

import {
  formatManifest,
  routePatternFromPageFile,
  sourceImplementsPolicy,
  sourceUsesEnglishOnlyMetadata,
  sourceUsesLocalizedMetadata,
  validateRoutes,
} from "./route-audit.mjs";

test("preserves the public URL shape inside proxy", () => {
  assert.equal(nextConfig.skipProxyUrlNormalize, true);
  assert.equal(nextConfig.skipTrailingSlashRedirect, true);
});

test("builds host-preserving locations for explicit English URLs", () => {
  assert.equal(
    unprefixedEnglishLocation("/en/about-us/", "?ref=test"),
    "/about-us/?ref=test",
  );
  assert.equal(unprefixedEnglishLocation("/en/"), "/");
  assert.equal(unprefixedEnglishLocation("/ja/about-us/"), null);
});

test("redirects all 12 legacy testimonial archives to active destinations", () => {
  assert.equal(legacyTestimonialRedirectCount, 12);
  assert.equal(
    getLegacyTestimonialDestination(
      "/",
      new URLSearchParams("ktspcategory=ahuja-residences-cyber-city-1"),
    ),
    "/hotels/gurugram/",
  );
  assert.equal(
    getLegacyTestimonialDestination(
      "/",
      new URLSearchParams("ktspcategory=ar-suites-klj-square-gurugram"),
    ),
    "/hotels/ar-suites-klj-square/",
  );
  assert.equal(
    getLegacyTestimonialDestination(
      "/",
      new URLSearchParams("ktspcategory=unknown"),
    ),
    undefined,
  );
  assert.equal(
    getLegacyTestimonialDestination(
      "/ja/",
      new URLSearchParams("ktspcategory=ahuja-residences-cyber-city-1"),
    ),
    undefined,
  );
});

test("redirects Japanese Web Story aliases to the canonical English family", async () => {
  const redirects = await nextConfig.redirects();

  assert.ok(
    redirects.some(
      ({ destination, permanent, source }) =>
        source === "/ja/web-stories/:slug/" &&
        destination === "/web-stories/:slug/" &&
        permanent,
    ),
  );
  assert.ok(
    redirects.some(
      ({ destination, permanent, source }) =>
        source === "/ja/web-stories/" &&
        destination === "/web-stories/" &&
        permanent,
    ),
  );
});

test("redirects no-slash English Web Story URLs without matching slash paths", () => {
  assert.equal(
    canonicalEnglishWebStoryLocation("/web-stories", "?ref=test"),
    "/web-stories/?ref=test",
  );
  assert.equal(
    canonicalEnglishWebStoryLocation("/web-stories/example-story"),
    "/web-stories/example-story/",
  );
  assert.equal(canonicalEnglishWebStoryLocation("/web-stories/"), null);
  assert.equal(
    canonicalEnglishWebStoryLocation("/web-stories/example-story/"),
    null,
  );
});

test("converts App Router page files to public patterns", () => {
  assert.equal(routePatternFromPageFile("page.tsx"), "/");
  assert.equal(routePatternFromPageFile("about-us/page.tsx"), "/about-us/");
  assert.equal(
    routePatternFromPageFile("(services)/hotels/[slug]/page.tsx"),
    "/hotels/[slug]/",
  );
  assert.equal(
    routePatternFromPageFile("web-stories/[slug]/route.ts"),
    "/web-stories/[slug]/",
  );
});

test("creates same-path Japanese counterparts", () => {
  assert.equal(localizedPath("/", "ja"), "/ja/");
  assert.equal(localizedPath("/hotels/example", "en"), "/hotels/example/");
  assert.equal(
    localizedPath("/hotels/example/", "ja"),
    "/ja/hotels/example/",
  );
  assert.deepEqual(localizedAlternates("/about-us/", ["en", "ja"]), {
    en: "https://ahujaresidences.com/about-us/",
    ja: "https://ahujaresidences.com/ja/about-us/",
    "x-default": "https://ahujaresidences.com/about-us/",
  });
  assert.equal(
    localizedAbsoluteUrl("/", "ja"),
    "https://ahujaresidences.com/ja/",
  );
  assert.deepEqual(localizedAlternates("/about-us/", ["en"]), {
    en: "https://ahujaresidences.com/about-us/",
    "x-default": "https://ahujaresidences.com/about-us/",
  });
});

test("rejects non-canonical public path inputs", () => {
  assert.throws(() => canonicalPublicPath("about-us"));
  assert.throws(() => canonicalPublicPath("//example.com/about-us"));
  assert.throws(() => canonicalPublicPath("/ja/about-us/"));
  assert.throws(() => canonicalPublicPath("/about-us/?preview=1"));
  assert.throws(() => localizedPath("/about-us/", "fr"));
  assert.throws(() => localizedAlternates("/about-us/", ["ja"]));
});

test("verifies noindex and redirect source behavior", () => {
  assert.equal(
    sourceImplementsPolicy(
      "export const metadata = { robots: { follow: false, index: false } };",
      "noindex",
    ),
    true,
  );
  assert.equal(
    sourceImplementsPolicy("export const metadata = {};", "noindex"),
    false,
  );
  assert.equal(
    sourceImplementsPolicy("redirect(careersUrl);", "redirect"),
    true,
  );
  assert.equal(sourceImplementsPolicy("permanentRedirect(destination);", "redirect"), true);
  assert.equal(sourceImplementsPolicy("return null;", "redirect"), false);
});

test("requires the shared localized metadata contract", () => {
  assert.equal(
    sourceUsesLocalizedMetadata(
      "return getLocalizedPageMetadata({ locale, metadata, path });",
    ),
    true,
  );
  assert.equal(sourceUsesLocalizedMetadata("return metadata;"), false);
  assert.equal(
    sourceUsesEnglishOnlyMetadata(
      "return getEnglishOnlyPageMetadata({ metadata, path });",
    ),
    true,
  );
});

test("rejects duplicates, prefixed paths, and changed noindex policy", () => {
  const errors = validateRoutes([
    { path: "/blogs/search-listing/", policy: "index" },
    { path: "/booking-confirmation/", policy: "noindex" },
    { path: "/careers/", policy: "redirect" },
    { path: "/example/", policy: "index" },
    { path: "/example/", policy: "index" },
    { path: "/ja/example/", policy: "index" },
    { path: "/thank-you/", policy: "noindex" },
  ]);

  assert.ok(errors.includes("/example/ is duplicated"));
  assert.ok(errors.includes("/ja/example/ is not a canonical unprefixed route"));
  assert.ok(errors.includes("/blogs/search-listing/ must remain noindex"));
});

test("formats a deterministic, reviewable manifest", () => {
  assert.equal(
    formatManifest([{ path: "/", policy: "index" }]),
    [
      "# Generated by `pnpm route:manifest`; review and commit route changes.",
      "# `index` has English and Japanese paths; `index-en` is English-only.",
      "# 1 retained public route identities.",
      "index\t/",
      "",
    ].join("\n"),
  );
});

test("parses only canonical public route manifest entries", () => {
  assert.deepEqual(
    parsePublicRouteManifest(
      "# Reviewed routes\nindex\t/\nindex-en\t/web-stories/example/\nnoindex\t/thank-you/\n",
    ),
    [
      { path: "/", policy: "index" },
      { path: "/web-stories/example/", policy: "index-en" },
      { path: "/thank-you/", policy: "noindex" },
    ],
  );
  assert.throws(() => parsePublicRouteManifest("draft\t/example/\n"));
  assert.throws(() => parsePublicRouteManifest("index\t/ja/example/\n"));
});

test("retains 37 Property routes after the four Gurugram hotel retirements", () => {
  const routes = parsePublicRouteManifest(
    readFileSync(
      new URL("../src/i18n/public-routes.txt", import.meta.url),
      "utf8",
    ),
  );
  const properties = routes.flatMap(({ path, policy }) => {
    const property =
      policy === "index" ? getPropertyIdentityFromPath(path) : undefined;
    return property ? [property] : [];
  });

  assert.equal(properties.length, 37);
  assert.equal(
    properties.filter(({ propertyType }) => propertyType === "hotel").length,
    12,
  );
  assert.equal(
    properties.filter(
      ({ propertyType }) => propertyType === "service-apartment",
    ).length,
    25,
  );
  for (const slug of [
    "ahuja-residency-cybercity-2",
    "ahuja-residency-dlf-phase-2",
    "ahuja-residency-cyber-city-1",
    "ahuja-residency-parklane",
  ]) {
    assert.equal(properties.some((property) => property.slug === slug), false, slug);
  }
  assert.ok(properties.some(({ slug }) => slug === "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram"));
});

test("recognizes retained Post detail routes without treating indexes as Posts", () => {
  assert.equal(getPostSlugFromPath("/blogs/example-post/"), "example-post");
  assert.equal(getPostSlugFromPath("/blogs/news/"), undefined);
  assert.equal(getPostSlugFromPath("/blogs/search-listing/"), undefined);
  assert.equal(getPostSlugFromPath("/blogs/page/2/"), undefined);
  assert.deepEqual(
    getUnpublishedPostPaths(
      [
        { path: "/blogs/published-post/" },
        { path: "/blogs/draft-post/" },
        { path: "/blogs/news/" },
      ],
      [{ slug: "published-post" }],
    ),
    ["/blogs/draft-post/"],
  );
});

test("retains all 62 reviewed Post detail routes", () => {
  const routes = parsePublicRouteManifest(
    readFileSync(
      new URL("../src/i18n/public-routes.txt", import.meta.url),
      "utf8",
    ),
  );

  assert.equal(
    routes.filter(({ path, policy }) =>
      policy === "index" && getPostSlugFromPath(path),
    ).length,
    62,
  );
});

test("retains 31 English-only Web Story routes with publication omission", () => {
  const routes = parsePublicRouteManifest(
    readFileSync(
      new URL("../src/i18n/public-routes.txt", import.meta.url),
      "utf8",
    ),
  );
  const storyRoutes = routes.filter(
    ({ path, policy }) =>
      policy === "index-en" && getWebStorySlugFromPath(path),
  );

  assert.equal(storyRoutes.length, 31);
  assert.deepEqual(
    getUnpublishedWebStoryPaths(storyRoutes, [
      { slug: getWebStorySlugFromPath(storyRoutes[0].path) },
    ]),
    storyRoutes.slice(1).map(({ path }) => path),
  );
});

test("serves the publication-aware sitemap at request time", () => {
  const source = readFileSync(
    new URL("../src/app/sitemap.ts", import.meta.url),
    "utf8",
  );

  assert.match(source, /export const dynamic = "force-dynamic";/);
  assert.match(source, /queryPublishedProperties/);
  assert.match(source, /getUnpublishedPropertyPaths/);
  assert.match(source, /queryPublishedPostSlugs/);
  assert.match(source, /getUnpublishedPostPaths/);
  assert.match(source, /queryPublishedWebStorySlugs/);
  assert.match(source, /getUnpublishedWebStoryPaths/);
  assert.match(source, /policy === "index-en"/);
});
