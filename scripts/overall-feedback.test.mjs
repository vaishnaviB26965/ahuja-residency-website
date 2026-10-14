import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const plan = JSON.parse(readFileSync(new URL("./data/overall-feedback.json", import.meta.url), "utf8"));
const routes = readFileSync(new URL("../src/i18n/public-routes.txt", import.meta.url), "utf8");

test("the reviewed hotel order retains real routes and groups AIR before AR Suites before Ahuja Residency", () => {
  assert.equal(plan.sortProperties.length, 16);
  assert.equal(new Set(plan.sortProperties.map(({ slug }) => slug)).size, 16);
  assert.equal(new Set(plan.sortProperties.map(({ sortOrder }) => sortOrder)).size, 16);
  const groups = plan.sortProperties.toSorted((a, b) => a.sortOrder - b.sortOrder).map(({ slug }) => {
    assert.ok(routes.includes(`/hotels/${slug}/`));
    return ["air-by-ahuja-residences", "hays-air-by-ahuja-residences"].includes(slug) ? 0 : slug.startsWith("ar-suites-") ? 1 : 2;
  });
  assert.deepEqual(groups, groups.toSorted());
});

test("upcoming announcements are translated and contain no unconfirmed date or booking action", () => {
  assert.equal(plan.upcomingHotels.length, 3);
  for (const hotel of plan.upcomingHotels) {
    for (const locale of ["en", "ja"]) {
      assert.ok(hotel.name[locale].trim());
      assert.ok(hotel.description[locale].trim());
      assert.doesNotMatch(hotel.description[locale], /2026|November|https?:\/\//i);
    }
  }
});
