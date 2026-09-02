import assert from "node:assert/strict";
import test from "node:test";

import {
  mapCmsWebStory,
  mapCmsWebStoryCard,
} from "../src/cms/web-story-data.ts";
import { renderWebStoryHtml } from "../src/cms/web-story-html.ts";
import {
  getAllWebStoryRevalidationPaths,
  getWebStoryRevalidationPaths,
  WEB_STORY_DETAIL_REVALIDATION_PATTERN,
} from "../src/cms/web-story-revalidation.ts";
import {
  changesWebStoryIdentity,
  getUnpublishedWebStoryPaths,
  getWebStoryPath,
  getWebStorySlugFromPath,
} from "../src/cms/web-story-routes.ts";
import {
  normalizeStoryLink,
  validateStoryLink,
} from "../src/cms/web-story-link.ts";
import { getWebStoryAssetDimensionError } from "../src/cms/web-story-media.ts";
import { protectWebStoryIdentity } from "../src/collections/hooks/protectWebStoryIdentity.ts";

const now = "2026-08-30T00:00:00.000Z";

function media(id, url = `/api/media/file/story-${id}.jpg`) {
  return {
    alt: null,
    createdAt: now,
    decorative: true,
    id,
    updatedAt: now,
    url,
  };
}

function story(overrides = {}) {
  return {
    _status: "draft",
    createdAt: now,
    id: 1,
    posterImage: media(1),
    posterLandscape: media(6, "/api/media/file/poster-landscape.jpg"),
    posterSquare: media(7, "/api/media/file/poster-square.jpg"),
    publisherLogo: media(2, "/api/media/file/logo.png"),
    seo: { description: null, title: "Story & search title" },
    slides: [
      {
        artworkLayers: [
          {
            height: 10,
            id: "art-1",
            image: media(4, "/api/media/file/overlay.png"),
            objectFit: "contain",
            width: 30,
            x: 64,
            y: 2,
            zIndex: 1,
          },
        ],
        backgroundObjectFit: "cover",
        backgroundObjectPosition: "25% 50%",
        ctaLabel: "View stays",
        ctaUrl: "/hotels/",
        id: "slide-1",
        image: media(3),
        imageAlt: "Guest room & balcony",
        textBlocks: [
          {
            fontSize: 46,
            fontFamily: "Playfair Display",
            fontWeight: "700",
            height: 16,
            id: "text-1",
            kind: "heading",
            lineHeight: 52,
            letterSpacing: 1.5,
            text: "First & foremost",
            textAlign: "left",
            textColor: "rgb(0, 0, 0)",
            width: 83,
            x: 6,
            y: 12,
            zIndex: 2,
          },
          {
            fontSize: 24,
            fontFamily: "Roboto",
            fontWeight: "400",
            height: 10,
            id: "text-2",
            kind: "body",
            lineHeight: 30,
            letterSpacing: 0,
            text: "First <slide>",
            textAlign: "left",
            textColor: "#fff",
            width: 80,
            x: 10,
            y: 70,
            zIndex: 3,
          },
        ],
      },
      {
        artworkLayers: [],
        backgroundObjectFit: "fill",
        backgroundObjectPosition: "50% 50%",
        body: null,
        ctaLabel: null,
        ctaUrl: null,
        durationSeconds: null,
        id: "slide-2",
        image: media(5),
        imageAlt: "Pool",
        textBlocks: [],
      },
    ],
    slug: "example-story",
    sortOrder: 4,
    title: "Example & Story",
    updatedAt: now,
    ...overrides,
  };
}

test("maps only the Web Story fields used by listing cards", () => {
  assert.deepEqual(mapCmsWebStoryCard(story()), {
    posterImage: "/api/media/file/story-1.jpg",
    slug: "example-story",
    title: "Example & Story",
  });
  assert.throws(
    () => mapCmsWebStoryCard(story({ posterImage: 1 })),
    /relationship was not populated/,
  );
});

test("maps the complete ordered Web Story contract", () => {
  const result = mapCmsWebStory(story());

  assert.equal(result.posterImage, "/api/media/file/story-1.jpg");
  assert.equal(result.posterLandscape, "/api/media/file/poster-landscape.jpg");
  assert.equal(result.posterSquare, "/api/media/file/poster-square.jpg");
  assert.equal(result.publisherLogo, "/api/media/file/logo.png");
  assert.equal(result.seoDescription, "");
  assert.deepEqual(
    result.slides.map(({ artworkLayers, image, cta, textBlocks }) => ({
      artworkLayers,
      cta,
      image,
      textBlocks,
    })),
    [
      {
        artworkLayers: [
          {
            height: 10,
            objectFit: "contain",
            url: "/api/media/file/overlay.png",
            width: 30,
            x: 64,
            y: 2,
            zIndex: 1,
          },
        ],
        cta: { label: "View stays", url: "/hotels/" },
        image: "/api/media/file/story-3.jpg",
        textBlocks: [
          {
            color: "rgb(0, 0, 0)",
            fontFamily: "Playfair Display",
            fontSize: 46,
            fontWeight: "700",
            height: 16,
            kind: "heading",
            lineHeight: 52,
            letterSpacing: 1.5,
            text: "First & foremost",
            textAlign: "left",
            width: 83,
            x: 6,
            y: 12,
            zIndex: 2,
          },
          {
            color: "#fff",
            fontFamily: "Roboto",
            fontSize: 24,
            fontWeight: "400",
            height: 10,
            kind: "body",
            lineHeight: 30,
            letterSpacing: 0,
            text: "First <slide>",
            textAlign: "left",
            width: 80,
            x: 10,
            y: 70,
            zIndex: 3,
          },
        ],
      },
      {
        artworkLayers: [],
        cta: undefined,
        image: "/api/media/file/story-5.jpg",
        textBlocks: [],
      },
    ],
  );
  assert.throws(
    () => mapCmsWebStory(story({ posterImage: 1 })),
    /relationship was not populated/,
  );
});

test("renders minimal AMP output without inventing absent metadata", () => {
  const html = renderWebStoryHtml(mapCmsWebStory(story()));

  assert.match(html, /<html amp lang="en">/);
  assert.match(html, /custom-element="amp-story"/);
  assert.match(
    html,
    /<head>\n<meta charset="utf-8">\n<script async src="https:\/\/cdn\.ampproject\.org\/v0\.js"><\/script>\n<script async custom-element="amp-story"/,
  );
  assert.match(html, /poster-landscape-src="\/api\/media\/file\/poster-landscape.jpg"/);
  assert.match(html, /poster-square-src="\/api\/media\/file\/poster-square.jpg"/);
  assert.match(html, /<amp-story-page id="slide-1">/);
  assert.match(html, /<amp-story-page id="slide-2">/);
  assert.doesNotMatch(html, /auto-advance-after/);
  assert.match(html, /First &amp; foremost/);
  assert.match(html, /First &lt;slide&gt;/);
  assert.match(html, /alt="Guest room &amp; balcony"/);
  assert.match(html, /class="story-layer story-artwork slide-1-art-1"/);
  assert.match(
    html,
    /\.slide-1-art-1\{left:64%;top:2%;width:30%;height:10%;z-index:1;--story-fit:contain\}/,
  );
  assert.match(
    html,
    /\.slide-1-text-1\{left:6%;top:12%;width:83%;height:16%;z-index:2;color:rgb\(0, 0, 0\);font-family:"Playfair Display",Georgia,serif;font-size:6.39cqw;line-height:7.22cqw;letter-spacing:0.21cqw;font-weight:700;text-align:left\}/,
  );
  assert.match(
    html,
    /\.slide-1-background\{--story-bg-fit:cover;--story-bg-position:25% 50%\}/,
  );
  assert.match(html, /<amp-story-page-outlink layout="nodisplay">/);
  assert.doesNotMatch(html, /<meta name="description"/);
  assert.doesNotMatch(html, /og:description/);
  assert.doesNotMatch(html, /twitter:description/);
});

test("scales imported typography from the 720-pixel Story canvas", () => {
  const document = story();
  Object.assign(document.slides[0].textBlocks[0], {
    fontSize: 82.37,
    letterSpacing: 2.16,
    lineHeight: 115.27,
  });
  const html = renderWebStoryHtml(mapCmsWebStory(document));

  assert.match(
    html,
    /font-size:11.44cqw;line-height:16.01cqw;letter-spacing:0.3cqw/,
  );
});

test("rejects protocol-relative Story actions", () => {
  assert.equal(validateStoryLink("/hotels/"), true);
  assert.equal(validateStoryLink("https://example.com/stay"), true);
  assert.match(String(validateStoryLink("//evil.example")), /HTTPS URL/);
  assert.match(String(validateStoryLink("/\\evil.example")), /HTTPS URL/);
  assert.match(String(validateStoryLink("javascript:alert(1)")), /HTTPS URL/);
});

test("keeps same-site Story actions inside the rebuilt app", () => {
  assert.equal(
    normalizeStoryLink("https://ahujaresidences.com/ar-suites-klj-square/"),
    "/ar-suites-klj-square/",
  );
  assert.equal(
    normalizeStoryLink(
      "https://ahujaresidences.com/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/",
    ),
    "/staycation-goals-boutique-hotels-in-delhi-ncr-worth-booking/",
  );
  assert.equal(
    normalizeStoryLink("https://ahujaresidences.com/hotels/ar-suites-jewels-royale"),
    "/hotels/ar-suites-jewels-royale/",
  );
  assert.equal(
    normalizeStoryLink("https://ahujaresidences.com//evil.example/path"),
    "/evil.example/path/",
  );
  assert.equal(
    normalizeStoryLink("https://example.com/stay"),
    "https://example.com/stay",
  );
});

test("serves retained Story fonts from the rebuilt app", () => {
  const html = renderWebStoryHtml(mapCmsWebStory(story()));

  assert.match(
    html,
    /url\("\/fonts\/glacial-indifference\/GlacialIndifference-Regular\.woff2"\)/,
  );
  assert.doesNotMatch(html, /storyasset\.link/);
});

test("enforces AMP Story poster and publisher-logo geometry", () => {
  assert.equal(
    getWebStoryAssetDimensionError("publisher logo", { height: 200, width: 200 }),
    undefined,
  );
  assert.equal(
    getWebStoryAssetDimensionError("portrait poster", { height: 1067, width: 800 }),
    undefined,
  );
  assert.equal(
    getWebStoryAssetDimensionError("landscape poster", { height: 900, width: 1200 }),
    undefined,
  );
  assert.equal(
    getWebStoryAssetDimensionError("square poster", { height: 600, width: 800 }),
    "square poster has the wrong aspect ratio.",
  );
  assert.equal(
    getWebStoryAssetDimensionError("square poster", { height: 600, width: 600 }),
    "square poster must be at least 640 by 640 pixels.",
  );
  assert.equal(
    getWebStoryAssetDimensionError("portrait poster", { height: 400, width: 300 }),
    "portrait poster must be at least 640 by 853 pixels.",
  );
  assert.equal(
    getWebStoryAssetDimensionError("publisher logo", { height: 64, width: 64 }),
    "publisher logo must be at least 96 by 96 pixels.",
  );
});

test("keeps Web Story URL identity immutable", () => {
  const current = { slug: "example-story" };

  assert.equal(getWebStoryPath(current), "/web-stories/example-story/");
  assert.equal(
    getWebStorySlugFromPath("/web-stories/example-story/"),
    "example-story",
  );
  assert.equal(getWebStorySlugFromPath("/ja/web-stories/example-story/"), undefined);
  assert.equal(changesWebStoryIdentity(current, {}), false);
  assert.equal(
    changesWebStoryIdentity(current, { slug: "changed-story" }),
    true,
  );
  assert.throws(
    () =>
      protectWebStoryIdentity({
        data: { slug: "changed-story" },
        operation: "update",
        originalDoc: current,
      }),
    /approved URL migration/,
  );
});

test("revalidates archive, detail, and sitemap only across publication", () => {
  assert.deepEqual(getWebStoryRevalidationPaths(story()), []);
  assert.deepEqual(
    getWebStoryRevalidationPaths(story({ _status: "published" })),
    [
      "/web-stories/",
      "/web-stories/example-story/",
      "/sitemap.xml",
    ],
  );
  assert.deepEqual(getAllWebStoryRevalidationPaths(), [
    "/web-stories/",
    "/sitemap.xml",
  ]);
  assert.equal(
    WEB_STORY_DETAIL_REVALIDATION_PATTERN,
    "/(web-stories)/web-stories/[slug]",
  );
});

test("removes only unpublished Web Story details from public consumers", () => {
  assert.deepEqual(
    getUnpublishedWebStoryPaths(
      [
        { path: "/web-stories/" },
        { path: "/web-stories/first/" },
        { path: "/web-stories/second/" },
        { path: "/blogs/" },
      ],
      [{ slug: "second" }],
    ),
    ["/web-stories/first/"],
  );
});
