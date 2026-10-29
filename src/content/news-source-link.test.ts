import assert from "node:assert/strict";
import test from "node:test";
import { getNewsSourceLink, orderNewsBySource } from "./news-source-link.ts";
import type { PostBlock } from "./post-content.ts";

const source = (text: string, href: string): PostBlock[] => [
  { content: [{ text: "Body." }], type: "paragraph" },
  { content: [{ text: "Source: " }, { href, text }], type: "paragraph" },
];

test("news source links keep editor-written link text", () => {
  assert.deepEqual(
    getNewsSourceLink(source("Read in Forbes India", "https://www.forbesindia.com/article/x")),
    { href: "https://www.forbesindia.com/article/x", label: "Read in Forbes India" },
  );
});

test("a bare-URL source link is labelled with the publication instead", () => {
  const href = "https://www.asiancommunitynews.com/jaideep-ahuja-assumes-chairmanship/";
  assert.deepEqual(getNewsSourceLink(source(href, href)), {
    href,
    publication: "Asian Community News",
  });
  assert.deepEqual(
    getNewsSourceLink(source("www.example-news.in/story", "https://www.example-news.in/story")),
    { href: "https://www.example-news.in/story", publication: "example-news.in" },
  );
});

test("unsafe, ambiguous and profile links are not shown as sources", () => {
  assert.equal(getNewsSourceLink(source("Read", "http://example.com/a")), undefined);
  assert.equal(getNewsSourceLink(source("Jaideep", "https://www.linkedin.com/in/jaideep")), undefined);
  assert.equal(
    getNewsSourceLink([
      { content: [{ href: "https://a.com/", text: "A" }, { href: "https://b.com/", text: "B" }], type: "paragraph" },
    ]),
    undefined,
  );
});

test("news with a source article come first, each group newest first", () => {
  const post = (slug: string, date: string, linked: boolean) => ({
    blocks: linked ? source("Read in Forbes India", "https://www.forbesindia.com/a") : [],
    date,
    slug,
  });
  const ordered = orderNewsBySource([
    post("old-plain", "2024-01-01", false),
    post("old-linked", "2025-03-24", true),
    post("new-plain", "2025-11-14", false),
    post("new-linked", "2025-11-01", true),
  ]);
  assert.deepEqual(ordered.map(({ slug }) => slug), ["new-linked", "old-linked", "new-plain", "old-plain"]);
});
