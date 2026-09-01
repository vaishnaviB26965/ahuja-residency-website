import assert from "node:assert/strict";
import test from "node:test";

import {
  addDesignReviewToHref,
  resolveDesignReview,
  resolveDesignReviewValues,
} from "../src/design-review.ts";

test("enables only explicit site design comparisons", () => {
  assert.deepEqual(resolveDesignReview("current"), {
    design: "current",
    enabled: true,
  });
  assert.deepEqual(resolveDesignReview("new"), {
    design: "new",
    enabled: true,
  });
});

test("keeps absent, repeated, and unknown values on the guest default", () => {
  for (const value of [undefined, "future", "", ["new", "current"]]) {
    assert.deepEqual(resolveDesignReview(value), {
      design: "current",
      enabled: false,
    });
  }
});

test("resolves URL search parameter values without accepting repeats", () => {
  assert.deepEqual(resolveDesignReviewValues(["new"]), {
    design: "new",
    enabled: true,
  });
  assert.deepEqual(resolveDesignReviewValues(["new", "current"]), {
    design: "current",
    enabled: false,
  });
});

test("carries review mode through primary navigation without losing link state", () => {
  assert.equal(
    addDesignReviewToHref("/about-us/", "new"),
    "/about-us/?design=new",
  );
  assert.equal(
    addDesignReviewToHref("/about-us/?source=nav#team", "current"),
    "/about-us/?source=nav&design=current#team",
  );
});
