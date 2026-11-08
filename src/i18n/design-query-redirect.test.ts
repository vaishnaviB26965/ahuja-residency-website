import assert from "node:assert/strict";
import test from "node:test";
import { getDesignQueryRedirect } from "./design-query-redirect.ts";

test("retires every comparison value in both languages", () => {
  for (const path of ["/", "/ja/", "/our-team/", "/ja/hotels/"]) {
    for (const search of [
      "?design=new",
      "?design=current",
      "?design=unknown",
      "?design=",
      "?design=new&design=current",
    ]) {
      assert.equal(getDesignQueryRedirect(path, search), path);
    }
  }
});
test("preserves useful filters, repeated values and encoded attribution", () => {
  assert.equal(
    getDesignQueryRedirect(
      "/ja/blogs/search-listing/",
      "?check-in=2026-12-01&design=current&location=New+Delhi&tag=a&tag=b&source=x%26y",
    ),
    "/ja/blogs/search-listing/?check-in=2026-12-01&location=New+Delhi&tag=a&tag=b&source=x%26y",
  );
  assert.equal(
    getDesignQueryRedirect(
      "/",
      "?design=new&redirect=https%3A%2F%2Fexample.com",
    ),
    "/?redirect=https%3A%2F%2Fexample.com",
  );
});
test("leaves clean URLs and other query parameters alone", () => {
  for (const query of ["", "?location=Delhi", "?redesign=new"])
    assert.equal(getDesignQueryRedirect("/", query), undefined);
});
