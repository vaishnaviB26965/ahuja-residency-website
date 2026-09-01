import assert from "node:assert/strict";
import test from "node:test";

import { resolveHomeDesign } from "../src/app/(frontend)/[locale]/_components/home/home-design-review.ts";

test("enables only explicit homepage design comparisons", () => {
  assert.deepEqual(resolveHomeDesign("current"), {
    design: "current",
    enabled: true,
  });
  assert.deepEqual(resolveHomeDesign("new"), {
    design: "new",
    enabled: true,
  });
});

test("keeps absent, repeated, and unknown values on the guest default", () => {
  for (const value of [undefined, "future", "", ["new", "current"]]) {
    assert.deepEqual(resolveHomeDesign(value), {
      design: "current",
      enabled: false,
    });
  }
});
