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
    "/our-team/",
    "/ja/our-team/",
    "/web-stories/hotel-manesar-gurgaon/",
    "/web-stories/",
    "/",
    "/ja/",
    "/blogs/news/",
    "/blogs/search-listing/",
    "/ja/partner-with-us/",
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
    "/blogs/page/2/",
    "/ja/web-stories/hotel-manesar-gurgaon/",
    "/ja/../admin/",
    "/?design=new&redirect=https://example.com",
    "/?design=new",
    "/ja/?design=new",
    "/about-us/?design=new",
    "/?design=current",
    "/?design=new#anything",
  ]) {
    assert.equal(isAllowedPreviewPath(path), false, String(path));
  }
});

test("rejects retired Long Stays previews in either locale", () => {
  for (const prefix of ["", "/ja"]) {
    for (const query of ["", "?design=new", "?design=current"]) {
      assert.equal(
        isAllowedPreviewPath(`${prefix}/long-stays/${query}`),
        false,
      );
    }
  }
});
