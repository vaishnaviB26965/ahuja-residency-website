import assert from "node:assert/strict";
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
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=verified-parent-map",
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
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=verified-parent-map",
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
