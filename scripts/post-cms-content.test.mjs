import assert from "node:assert/strict";
import test from "node:test";

import { mapCmsPost } from "../src/cms/post-data.ts";
import {
  changesPostIdentity,
  getUnpublishedPostPaths,
  getPostSlugFromPath,
  includePublishedPostRoutes,
} from "../src/cms/post-routes.ts";
import {
  getAllPostRevalidationPaths,
  getPostRevalidationPaths,
  POST_DETAIL_REVALIDATION_PATTERNS,
} from "../src/cms/post-revalidation.ts";
import { protectPostIdentity } from "../src/collections/hooks/protectPostIdentity.ts";

const now = "2026-08-30T00:00:00.000Z";

test("new published editorial slugs join the sitemap without replacing retained policies", () => {
  const routes = [{ path: "/blogs/", policy: "index" }, { path: "/blogs/retired-post/", policy: "redirect" }];
  assert.deepEqual(includePublishedPostRoutes(routes, [{ slug: "new-award" }, { slug: "new-award" }, { slug: "retired-post" }, { slug: "news" }]),
    [...routes, { path: "/blogs/new-award/", policy: "index" }]);
  for (const reserved of ["news", "search-listing", "page", "invalid/name"]) assert.equal(getPostSlugFromPath(`/blogs/${reserved}/`), undefined);
  assert.equal(getPostSlugFromPath("/blogs/new-award/"), "new-award");
});

function media(overrides = {}) {
  return {
    alt: "Localized article image",
    createdAt: now,
    decorative: false,
    id: 1,
    updatedAt: now,
    url: "/api/media/file/article.webp",
    ...overrides,
  };
}

function post(overrides = {}) {
  return {
    _status: "draft",
    author: "",
    content: [
      {
        blockType: "heading",
        content: [{ bold: false, italic: false, text: "Section" }],
        level: "2",
      },
      {
        blockType: "paragraph",
        content: [
          {
            bold: true,
            href: "/contact-us/",
            italic: false,
            text: "Linked copy",
          },
        ],
      },
      {
        blockType: "list",
        items: [
          { content: [{ bold: false, italic: true, text: "Item" }] },
        ],
        ordered: true,
      },
      {
        blockType: "table",
        rows: [
          {
            cells: [
              { content: [{ bold: false, italic: false, text: "Cell" }] },
            ],
          },
        ],
      },
    ],
    createdAt: now,
    excerpt: "Localized excerpt",
    featuredImage: media(),
    id: 1,
    postType: "blog",
    publishedAt: "2026-08-10T12:09:39.000Z",
    seo: {
      description: "Localized SEO description",
      title: "Localized SEO title",
    },
    slug: "example-post",
    tags: [{ label: "Travel" }],
    title: "Localized title",
    updatedAt: now,
    ...overrides,
  };
}

test("maps every supported Post block into the guest contract", () => {
  const result = mapCmsPost(post());

  assert.equal(result.image, "/api/media/file/article.webp");
  assert.equal(result.imageAlt, "Localized article image");
  assert.deepEqual(result.blocks, [
    {
      content: [{ text: "Section" }],
      level: 2,
      type: "heading",
    },
    {
      content: [
        { bold: true, href: "/contact-us/", text: "Linked copy" },
      ],
      type: "paragraph",
    },
    {
      items: [[{ italic: true, text: "Item" }]],
      ordered: true,
      type: "list",
    },
    {
      rows: [[[{ text: "Cell" }]]],
      type: "table",
    },
  ]);
  assert.deepEqual(result.tags, ["Travel"]);
});

test("requires a visible author for News records", () => {
  assert.throws(() => mapCmsPost(post({ postType: "news" })), {
    message: "example-post: News author is missing",
  });

  assert.equal(
    mapCmsPost(post({ author: "Ahuja Residences", postType: "news" })).author,
    "Ahuja Residences",
  );
});

test("requires populated Post media", () => {
  assert.throws(() => mapCmsPost(post({ featuredImage: 42 })), {
    message: "Featured image relationship was not populated",
  });
});

test("protects every persisted Post identity", () => {
  const current = { postType: "blog", slug: "example-post" };

  assert.equal(changesPostIdentity(current, { slug: "changed" }), true);
  assert.equal(changesPostIdentity(current, { postType: "news" }), true);
  assert.equal(changesPostIdentity(current, { slug: current.slug }), false);
});

test("allows Post creation but rejects an unapproved persisted identity change", () => {
  const data = { postType: "blog", slug: "example-post" };

  assert.deepEqual(
    protectPostIdentity({
      data,
      operation: "create",
      originalDoc: { postType: "news", slug: "legacy-post" },
    }),
    data,
  );
  assert.throws(
    () =>
      protectPostIdentity({
        data: { slug: "changed-post" },
        operation: "update",
        originalDoc: data,
      }),
    /approved URL migration/,
  );
});

test("skips revalidation for draft-only Post saves", () => {
  assert.deepEqual(
    getPostRevalidationPaths(post(), post({ slug: "previous-draft" })),
    [],
  );
});

test("revalidates both locales and every Post consumer on publication", () => {
  const paths = getPostRevalidationPaths(post({ _status: "published" }));

  assert.ok(paths.includes("/en/blogs/example-post"));
  assert.ok(paths.includes("/ja/blogs/example-post"));
  assert.ok(paths.includes("/en/blogs"));
  assert.ok(paths.includes("/ja/blogs/news"));
  assert.ok(paths.includes("/en/blogs/page/6"));
  assert.ok(paths.includes("/ja"));
  assert.ok(!paths.some((path) => path.includes("sitemap.xml")));
  assert.equal(new Set(paths).size, paths.length);
  assert.deepEqual(POST_DETAIL_REVALIDATION_PATTERNS, [
    "/(frontend)/[locale]/blogs/[slug]",
  ]);
});

test("refreshes every Post consumer when shared Post media changes", () => {
  const paths = getAllPostRevalidationPaths();

  assert.ok(paths.includes("/en/blogs"));
  assert.ok(paths.includes("/ja/blogs/page/6"));
  assert.ok(!paths.some((path) => path.includes("sitemap.xml")));
  assert.equal(new Set(paths).size, paths.length);
});

test("removes only unpublished Post details from the sitemap", () => {
  assert.deepEqual(
    getUnpublishedPostPaths(
      [
        { path: "/blogs/" },
        { path: "/blogs/published-post/" },
        { path: "/blogs/unpublished-post/" },
        { path: "/blogs/news/" },
      ],
      [{ slug: "published-post" }],
    ),
    ["/blogs/unpublished-post/"],
  );
});

test("editorial excerpt leaves current article text and excerpt intact", () => {
  const source = post({ redesignExcerpt: "New-design excerpt." });
  const result = mapCmsPost(source);
  assert.equal(result.excerpt, source.excerpt);
  assert.equal(result.redesignExcerpt, "New-design excerpt.");
  assert.equal(mapCmsPost(post()).redesignExcerpt, undefined);
});
