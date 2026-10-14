import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  getVenueImage,
  getVenueDisplayName,
  indexVenues,
  mapCmsVenue,
  resolveVenueReference,
} from "../src/cms/venue-data.ts";
import {
  getAllVenueRevalidationPaths,
  getVenueRevalidationPaths,
} from "../src/cms/venue-revalidation.ts";
import { protectVenueIdentity } from "../src/collections/hooks/protectVenueIdentity.ts";

const now = "2026-08-30T00:00:00.000Z";

function readJson(relativePath) {
  return JSON.parse(
    readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8"),
  );
}

function media(id, alt) {
  return {
    alt,
    createdAt: now,
    decorative: false,
    id,
    updatedAt: now,
    url: `/api/media/file/venue-${id}.jpg`,
  };
}

function property() {
  return {
    _status: "published",
    booking: { mode: "enquiry" },
    city: 1,
    createdAt: now,
    heroImages: [media(99, "Property")],
    id: 7,
    listingImage: media(99, "Property"),
    name: "Parent Property",
    propertyType: "hotel",
    seo: {
      description: "Description",
      image: media(99, "Property"),
      title: "Title",
    },
    slug: "parent-property",
    sortOrder: 1,
    summary: "Summary",
    updatedAt: now,
  };
}

function venue(overrides = {}) {
  return {
    _status: "draft",
    createdAt: now,
    id: 1,
    images: [
      { image: media(1, "Dining room"), key: "dining-card" },
      { image: media(2, "Location card"), key: "location-card" },
    ],
    key: "sample-venue",
    name: "Sample Venue",
    property: property(),
    summary: "Venue summary",
    updatedAt: now,
    venueType: "restaurant",
    ...overrides,
  };
}

test("maps a reusable Venue and its keyed Media roles", () => {
  const result = mapCmsVenue(venue());

  assert.deepEqual(result.property, {
    name: "Parent Property",
    propertyType: "hotel",
    slug: "parent-property",
  });
  assert.equal(result.name, "Sample Venue");
  assert.equal(getVenueDisplayName(result), "Sample Venue — Parent Property");
  assert.equal(
    getVenueImage(result, "location-card").url,
    "/api/media/file/venue-2.jpg",
  );
  assert.equal(
    resolveVenueReference(indexVenues([result]), {
      imageKey: "dining-card",
      venueKey: "sample-venue",
    }).image.alt,
    "Dining room",
  );
  assert.equal(
    resolveVenueReference(indexVenues([result]), {
      imageKey: "dining-card",
      venueKey: "unpublished-venue",
    }),
    null,
  );
});

test("frontend pages retain presentation copy while reusable Venue fields come from CMS", () => {
  const food = readJson("src/content/food-beverages/en.json");
  const banquets = readJson("src/content/banquets/en.json");
  const meetings = readJson("src/content/meetings/en.json");
  const cafe = readJson("src/content/cafe-breeze/en.json");
  const asagao = readJson("src/content/asagao/en.json");
  const capacity = readJson("src/content/venue-capacity/en.json");

  const primaryReferences = [
    ...food.restaurants,
    ...banquets.venues,
    ...meetings.locations.flatMap(({ rooms }) => rooms),
  ];
  assert.deepEqual(
    primaryReferences.map(({ venueKey }) => venueKey),
    [
      "air-cafe-breeze",
      "klj-asagao",
      "klj-cafe-breeze",
      "mayfield-cafe-breeze",
      "jewels-atrium-restaurant",
      "air-oasis-banquet",
      "klj-oasis-banquet",
      "klj-lawns",
      "mayfield-oasis-banquet",
      "air-aura-meeting-room",
      "air-sky-pavilion",
      "parklane-meeting-hall",
      "cyber-city-2-conference-hall",
      "jewels-meeting-room",
      "sunder-nagar-meeting-room",
    ],
  );
  for (const reference of primaryReferences) {
    for (const reusableField of ["alt", "description", "image", "title"]) {
      assert.equal(reusableField in reference, false);
    }
  }

  assert.equal(cafe.features[0].venueKey, undefined);
  for (const feature of cafe.features.slice(1)) {
    assert.equal(typeof feature.venueKey, "string");
    assert.equal(typeof feature.imageKey, "string");
    assert.equal("alt" in feature, false);
    assert.equal("image" in feature, false);
    assert.equal("title" in feature, false);
    assert.ok(feature.description.length > 0);
  }
  assert.ok(cafe.locationPanel.locations.every(({ title }) => title === undefined));

  assert.deepEqual(asagao.hero, {
    venueKey: "klj-asagao",
    imageKey: "hero",
    title: "Asagao – The Japanese Kitchen",
  });
  assert.deepEqual(
    Object.values(asagao.features).map(({ imageKey }) => imageKey),
    ["hero", "menu", "atmosphere"],
  );
  assert.equal(capacity.rows.length, 12);
  assert.ok(capacity.rows.every(({ venueKey }) => typeof venueKey === "string"));
});

test("city event pages reference reusable Venues without replacing bespoke cards", () => {
  const content = readJson("src/content/event-locations/en.json");
  const cards = Object.values(content.locations).flatMap(({ groups }) =>
    groups.flatMap(({ featuredCard, supportingCards }) => [
      featuredCard,
      ...supportingCards,
    ]),
  );
  const venueCards = cards.filter(({ venueKey }) => typeof venueKey === "string");
  const bespokeCards = cards.filter(({ venueKey }) => venueKey === undefined);

  assert.equal(venueCards.length, 13);
  assert.ok(
    venueCards.every(
      (card) =>
        card.imageKey === "location-card" &&
        !("image" in card) &&
        !("title" in card),
    ),
  );
  assert.equal(bespokeCards.length, 9);
  assert.ok(
    bespokeCards.every(
      ({ image, title }) => typeof image === "string" && typeof title === "string",
    ),
  );
});

test("rejects missing relationships and duplicate Media keys", () => {
  assert.throws(
    () => mapCmsVenue(venue({ property: 7 })),
    /Property relationship was not populated/,
  );
  assert.throws(
    () =>
      mapCmsVenue(
        venue({
          images: [
            { image: media(1, "First"), key: "card" },
            { image: media(2, "Second"), key: "card" },
          ],
        }),
      ),
    /image keys must be unique/,
  );
});

test("revalidates all localized Venue consumers only across publication", () => {
  const paths = getAllVenueRevalidationPaths();
  assert.equal(paths.length, 18);
  assert.ok(paths.includes("/banquets/"));
  assert.ok(paths.includes("/ja/banquets/"));
  assert.ok(paths.includes("/food-beverages/"));
  assert.ok(paths.includes("/ja/pune/"));
  assert.deepEqual(getVenueRevalidationPaths({ _status: "draft" }), []);
  assert.equal(
    getVenueRevalidationPaths(
      { _status: "draft" },
      { _status: "published" },
    ).length,
    18,
  );
});

test("protects a persisted Venue key", () => {
  const unchanged = {};
  assert.equal(
    protectVenueIdentity({
      data: unchanged,
      operation: "update",
      originalDoc: { key: "sample-venue" },
    }),
    unchanged,
  );
  assert.throws(
    () =>
      protectVenueIdentity({
        data: { key: "renamed-venue" },
        operation: "update",
        originalDoc: { key: "sample-venue" },
      }),
    /approved content migration/,
  );
});

test("text-only venues remain visible in a location directory without fabricating a photo", () => {
  const result = mapCmsVenue(venue({ images: undefined }));
  assert.equal(result.property.slug, "parent-property");
  assert.deepEqual(result.images, {});
  assert.throws(() => getVenueImage(result, "dining-card"), /missing Venue image/);
});

test("reviewed dining locations have real property routes and preserve supplied capacities", () => {
  const plan = readJson("scripts/data/venue-feedback.json");
  const cafe = readJson("src/content/cafe-breeze/en.json");
  const routes = readFileSync(new URL("../src/i18n/public-routes.txt", import.meta.url), "utf8");
  const keys = cafe.locationPanel.locations.map(({ venueKey }) => venueKey);
  assert.equal(new Set(keys).size, 7);
  for (const key of keys) {
    const venue = plan.find((item) => item.key === key);
    assert.ok(venue?.summary.en && venue.summary.ja);
    assert.ok(routes.includes(`/hotels/${venue.property}/`));
  }
  const capacity = readJson("src/content/venue-capacity/en.json");
  for (const [key, floating] of [["air-oasis-banquet",120],["mayfield-oasis-banquet",150],["klj-oasis-banquet",100],["klj-lawns",800],["hays-oasis-banquet",120],["sage-oasis-banquet",70]]) {
    assert.equal(capacity.rows.find((row) => row.venueKey === key).floating, floating);
  }
  assert.equal(capacity.rows.find((row) => row.venueKey === "air-sky-pavilion").floating, null);
});
