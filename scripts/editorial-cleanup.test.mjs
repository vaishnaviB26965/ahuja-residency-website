import assert from "node:assert/strict";
import test from "node:test";
import { appendNewsSource, deduplicateAmenities } from "./editorial-cleanup.ts";
import { getNewsSourceLink } from "../src/content/news-source-link.ts";

test("removes duplicate references across groups but preserves distinct facilities and row IDs", () => {
  const amenities = new Map([[1, { name: "CCTV surveillance" }], [2, { name: " CCTV surveillance " }], [3, { name: "CCTV in common areas" }], [4, { name: "Free parking" }], [5, { name: "Visitor parking" }]]);
  const groups = [{ id: "a", title: "Property", amenities: [1, 4] }, { id: "b", title: "Safety", amenities: [2, 3, 5] }, { id: "c", title: "Featured", amenities: [1] }];
  const result = deduplicateAmenities(groups, amenities);
  assert.deepEqual(result, [groups[0], { ...groups[1], amenities: [3, 5] }]);
  assert.deepEqual(deduplicateAmenities(result, amenities), result);
  assert.deepEqual(groups[1].amenities, [2, 3, 5]);
  assert.throws(() => deduplicateAmenities(groups, new Map()), /Missing amenity/);
});

test("source updates are idempotent and preserve article content and existing IDs", () => {
  const content = [{ id: "paragraph", blockType: "paragraph", content: [{ id: "text", text: "Existing editorial copy" }] }];
  const href = "https://example.com/article";
  const result = appendNewsSource(content, href, "Read the article");
  assert.deepEqual(result[0], content[0]);
  assert.deepEqual(appendNewsSource(result, href, "Read the article"), result);
  const localized = appendNewsSource(result, href, "記事を読む");
  assert.equal(localized.at(-1).content[0].text, "記事を読む");
  assert.throws(() => appendNewsSource(content, "javascript:alert(1)", "Unsafe"), /HTTPS/);
});

test("news cards reuse the final CMS source link without linking to profiles or local announcements", () => {
  const paragraph = (content) => ({ type: "paragraph", content });
  assert.deepEqual(getNewsSourceLink([paragraph([{ text: "Read More: " }, { text: "Read in Publisher", href: "https://example.com/article" }])]), { label: "Read in Publisher", href: "https://example.com/article" });
  for (const href of ["/cafe-breeze/", "javascript:alert(1)", "https://www.linkedin.com/in/jaideepahuja/", "https://user:password@example.com/"]) {
    assert.equal(getNewsSourceLink([paragraph([{ text: "Link", href }])]), undefined);
  }
  assert.equal(getNewsSourceLink([paragraph([{ text: "Announcement" }])]), undefined);
  assert.equal(getNewsSourceLink([paragraph([{ text: "A", href: "https://example.com/a" }, { text: "B", href: "https://example.com/b" }])]), undefined);
});
