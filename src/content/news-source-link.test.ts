import assert from "node:assert/strict";
import test from "node:test";
import { getNewsSourceLink } from "./news-source-link.ts";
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
