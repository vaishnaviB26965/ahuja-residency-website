import assert from "node:assert/strict";
import test from "node:test";

import { isAllowedPreviewPath } from "../src/cms/preview-path.mjs";

test("allows only the implemented preview route families", () => {
  for (const path of [
    "/",
    "/ja/",
    "/hotels/ahuja-residency-gcr/",
    "/ja/service-apartments/central-park/",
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
    "/blogs/not-enabled-yet/",
    "/ja/../admin/",
  ]) {
    assert.equal(isAllowedPreviewPath(path), false, String(path));
  }
});
