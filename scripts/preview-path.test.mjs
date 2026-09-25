import assert from "node:assert/strict";
import test from "node:test";

import { isAllowedPreviewPath } from "../src/cms/preview-path.mjs";

test("allows only the implemented preview route families", () => {
  for (const path of [
    "/hotels/ahuja-residency-gcr/",
    "/ja/service-apartments/central-park/",
    "/blogs/hotel-manesar-gurgaon/",
    "/ja/blogs/hotel-manesar-gurgaon/",
    "/our-gallery/",
    "/ja/faqs/",
    "/testimonials/",
    "/food-beverages/",
    "/ja/meetings/",
    "/banquets/",
    "/web-stories/hotel-manesar-gurgaon/",
  ]) {
    assert.equal(isAllowedPreviewPath(path), true, path);
  }
});

test("rejects external, malformed, and unimplemented preview paths", () => {
  for (const path of [
    null,
    "https://example.com/",
    "//example.com/",
    "/admin/",
    "/api/users/",
    "/hotels/UPPERCASE/",
    "/hotels/missing-trailing-slash",
    "/",
    "/ja/",
    "/blogs/news/",
    "/blogs/page/2/",
    "/blogs/search-listing/",
    "/ja/web-stories/hotel-manesar-gurgaon/",
    "/ja/../admin/",
  ]) {
    assert.equal(isAllowedPreviewPath(path), false, String(path));
  }
});

test("Long Stays preview accepts only the exact local review route", () => {
  assert.equal(isAllowedPreviewPath("/long-stays/?design=new"), true);
  assert.equal(isAllowedPreviewPath("/ja/long-stays/?design=new"), true);
  assert.equal(isAllowedPreviewPath("/long-stays/?design=new&redirect=https://example.com"), false);
  assert.equal(isAllowedPreviewPath("//example.com/long-stays/?design=new"), false);
});
