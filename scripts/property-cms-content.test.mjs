import assert from "node:assert/strict";
import test from "node:test";

import { mapCmsPropertyPageData } from "../src/cms/property-page-data.ts";
import {
  mapCmsPropertyListing,
  mergePropertyListings,
  resolveRelatedPropertyListings,
} from "../src/cms/property-listing-data.ts";
import {
  changesCmsOwnedPropertyIdentity,
  getUnpublishedCmsPropertyPaths,
} from "../src/cms/property-ownership.ts";
import {
  getOwnedPropertyRevalidationPaths,
  getPropertyListingsCacheScope,
  getPropertyRevalidationPaths,
  getVersionedDependencyRevalidationPaths,
  PROPERTY_DETAIL_REVALIDATION_PATTERNS,
} from "../src/cms/property-revalidation.ts";

const now = "2026-08-21T00:00:00.000Z";

function media(id, url, alt) {
  return {
    alt,
    createdAt: now,
    decorative: false,
    id,
    updatedAt: now,
    url,
  };
}

function amenity(id, key) {
  return {
    _status: "published",
    category: "featured",
    createdAt: now,
    icon: media(10_000 + id, `/api/media/file/${key}.svg`, ""),
    id,
    key,
    name: key,
    updatedAt: now,
  };
}

function property(overrides = {}) {
  const hero = media(1, "/api/media/file/hero.webp", "Localized hero");
  const icon = media(2, "/api/media/file/icon.webp", "");
  const floorPlan = media(3, "/api/media/file/floor.webp", "Floor plan");

  return {
    _status: "draft",
    booking: {
      mode: "booking",
      provider: "synxis",
      providerChainId: "34682",
      providerPropertyId: "96788",
    },
    city: {
      _status: "draft",
      createdAt: now,
      id: 1,
      name: "Delhi",
      slug: "delhi",
      updatedAt: now,
    },
    createdAt: now,
    detailBlocks: [
      { blockType: "heading", level: "3", text: "Details" },
      { blockType: "paragraph", lead: "Lead", text: "Copy" },
      {
        blockType: "list",
        items: [{ lead: "Item", text: "Value" }],
        ordered: false,
      },
    ],
    faqs: [
      {
        _status: "draft",
        answer: "Answer",
        createdAt: now,
        id: 1,
        key: "faq",
        question: "Question",
        updatedAt: now,
      },
    ],
    featureGroups: [
      {
        amenities: [
          {
            _status: "draft",
            category: "featured",
            createdAt: now,
            icon,
            id: 1,
            key: "wifi",
            name: "Wi-Fi",
            updatedAt: now,
          },
        ],
        title: "Amenities",
      },
    ],
    floorPlans: [
      {
        description: "Plan description",
        image: floorPlan,
        key: "plan-1",
        name: "Plan",
      },
    ],
    galleryImages: [hero],
    googleReviewsUrl: "https://www.google.com/maps/example",
    heroImages: [hero],
    id: 1,
    listingImage: hero,
    mapEmbedUrl: "https://www.google.com/maps/embed/example",
    name: "Pilot Property",
    nearbyGroups: [
      {
        heading: "Nearby",
        places: [{ distance: "1 km", name: "Station" }],
      },
    ],
    propertyType: "hotel",
    relatedProperties: [
      { propertyType: "hotel", slug: "related-hotel" },
      {
        propertyType: "service-apartment",
        slug: "related-apartment",
      },
    ],
    rooms: [
      {
        description: "Room description",
        features: [{ label: "Desk" }],
        images: [hero],
        key: "room-1",
        name: "Room",
      },
    ],
    seo: {
      description: "SEO description",
      image: hero,
      title: "SEO title",
    },
    slug: "pilot-property",
    sortOrder: 1,
    summary: "Summary",
    testimonials: [
      {
        _status: "draft",
        author: "Guest",
        createdAt: now,
        id: 1,
        key: "guest",
        quote: "Quote",
        rating: null,
        updatedAt: now,
      },
    ],
    updatedAt: now,
    ...overrides,
  };
}

test("maps a populated Payload Property into the public page contract", () => {
  const result = mapCmsPropertyPageData(property());

  assert.deepEqual(result.booking, {
    chainId: "34682",
    hotelId: "96788",
    provider: "synxis",
  });
  assert.equal(result.property.city, "Delhi");
  assert.equal(result.property.detailBlocks[0].level, 3);
  assert.deepEqual(result.property.featureGroups[0].items[0], {
    icon: "/api/media/file/icon.webp",
    label: "Wi-Fi",
  });
  assert.deepEqual(result.property.heroImages[0], {
    alt: "Localized hero",
    url: "/api/media/file/hero.webp",
  });
  assert.deepEqual(result.property.galleryImages[0], {
    alt: "Localized hero",
    url: "/api/media/file/hero.webp",
  });
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "related-hotel" },
    {
      propertyType: "service-apartment",
      slug: "related-apartment",
    },
  ]);
  assert.equal(result.property.roomTypes[0].features[0], "Desk");
  assert.equal(result.property.testimonials[0].rating, null);
});

test("preserves an amenity that intentionally has no icon", () => {
  const source = property();
  source.featureGroups[0].amenities[0].icon = null;

  const result = mapCmsPropertyPageData(source);

  assert.deepEqual(result.property.featureGroups[0].items[0], {
    icon: "",
    label: "Wi-Fi",
  });
});

test("maps enquiry mode without inventing a booking provider", () => {
  const result = mapCmsPropertyPageData(
    property({ booking: { mode: "enquiry" }, propertyType: "service-apartment" }),
  );

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
});

test("preserves CMS media focal points when a Property has no relationship crop", () => {
  const hero = {
    ...media(11, "/api/media/file/positioned.webp", "Positioned hero"),
    focalX: 0,
    focalY: 50,
  };
  const result = mapCmsPropertyPageData(property({ heroImages: [hero] }));

  assert.deepEqual(result.property.heroImages[0], {
    alt: "Positioned hero",
    focalX: 0,
    focalY: 50,
    url: "/api/media/file/positioned.webp",
  });
});

test("prefers the Property relationship crop over shared Media focal metadata", () => {
  const hero = {
    ...media(12, "/api/media/file/shared-positioned.webp", "Shared hero"),
    focalX: 75,
    focalY: 25,
  };
  const result = mapCmsPropertyPageData(
    property({
      heroImageFocalPoints: [{ x: 0, y: 50 }],
      heroImages: [hero],
    }),
  );

  assert.deepEqual(result.property.heroImages[0], {
    alt: "Shared hero",
    focalX: 0,
    focalY: 50,
    url: "/api/media/file/shared-positioned.webp",
  });
});

test("rejects a partial Property hero-crop contract", () => {
  assert.throws(
    () =>
      mapCmsPropertyPageData(
        property({
          heroImageFocalPoints: [{ x: 0, y: 50 }],
          heroImages: [
            media(13, "/api/media/file/hero-one.webp", "Hero one"),
            media(14, "/api/media/file/hero-two.webp", "Hero two"),
          ],
          slug: "partial-hero-crops",
        }),
      ),
    /partial-hero-crops: hero crop positions must match its hero images/,
  );
});

test("maps Noida's BookMyStay contract from Payload", () => {
  const result = mapCmsPropertyPageData(
    property({
      booking: {
        mode: "booking",
        provider: "bookmystay",
        providerPropertyId: "41408",
      },
      slug: "ahuja-residency-noida",
    }),
  );

  assert.deepEqual(result.booking, {
    hotelId: "41408",
    provider: "bookmystay",
  });
});

test("maps AIR's complete media, related-card, and SynXis contracts from Payload", () => {
  const base = property();
  const heroImages = Array.from({ length: 13 }, (_, index) =>
    media(100 + index, `/api/media/file/air-hero-${index + 1}.webp`, `Hero ${index + 1}`),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(200 + index, `/api/media/file/air-gallery-${index + 1}.webp`, `Gallery ${index + 1}`),
  );
  const rooms = Array.from({ length: 3 }, (_, roomIndex) => ({
    ...base.rooms[0],
    images: Array.from({ length: 3 }, (_, imageIndex) =>
      media(
        300 + roomIndex * 3 + imageIndex,
        `/api/media/file/air-room-${roomIndex + 1}-${imageIndex + 1}.webp`,
        `Room ${roomIndex + 1} image ${imageIndex + 1}`,
      ),
    ),
    key: `air-room-${roomIndex + 1}`,
    name: `AIR room ${roomIndex + 1}`,
  }));
  const result = mapCmsPropertyPageData(
    property({
      booking: {
        mode: "booking",
        provider: "synxis",
        providerChainId: "34682",
        providerPropertyId: "96784",
      },
      galleryImages,
      heroImages,
      relatedProperties: [
        { propertyType: "hotel", slug: "ar-suites-sohna-road" },
        { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
        { propertyType: "hotel", slug: "ahuja-residences-gcr" },
      ],
      rooms,
      slug: "air-by-ahuja-residences",
    }),
  );

  assert.deepEqual(result.booking, {
    chainId: "34682",
    hotelId: "96784",
    provider: "synxis",
  });
  assert.equal(result.property.heroImages.length, 13);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3, 3, 3],
  );
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
});

test("maps KLJ's complete media, related-card, and SynXis contracts from Payload", () => {
  const base = property();
  const heroImages = Array.from({ length: 14 }, (_, index) =>
    media(400 + index, `/api/media/file/klj-hero-${index + 1}.webp`, `Hero ${index + 1}`),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(500 + index, `/api/media/file/klj-gallery-${index + 1}.webp`, `Gallery ${index + 1}`),
  );
  const rooms = Array.from({ length: 3 }, (_, roomIndex) => ({
    ...base.rooms[0],
    images: Array.from({ length: 3 }, (_, imageIndex) =>
      media(
        600 + roomIndex * 3 + imageIndex,
        `/api/media/file/klj-room-${roomIndex + 1}-${imageIndex + 1}.webp`,
        `Room ${roomIndex + 1} image ${imageIndex + 1}`,
      ),
    ),
    key: `klj-room-${roomIndex + 1}`,
    name: `KLJ room ${roomIndex + 1}`,
  }));
  const result = mapCmsPropertyPageData(
    property({
      booking: {
        mode: "booking",
        provider: "synxis",
        providerChainId: "34682",
        providerPropertyId: "96786",
      },
      galleryImages,
      heroImages,
      relatedProperties: [
        { propertyType: "hotel", slug: "ar-suites-sohna-road" },
        { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
        { propertyType: "hotel", slug: "ahuja-residences-gcr" },
      ],
      rooms,
      slug: "ar-suites-klj-square",
    }),
  );

  assert.deepEqual(result.booking, {
    chainId: "34682",
    hotelId: "96786",
    provider: "synxis",
  });
  assert.equal(result.property.heroImages.length, 14);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3, 3, 3],
  );
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
});

test("maps SAGE's complete media, related-card, and BookMyStay contracts from Payload", () => {
  const base = property();
  const heroImages = Array.from({ length: 8 }, (_, index) =>
    media(700 + index, `/api/media/file/sage-hero-${index + 1}.webp`, `Hero ${index + 1}`),
  );
  const galleryImages = Array.from({ length: 13 }, (_, index) =>
    media(800 + index, `/api/media/file/sage-gallery-${index + 1}.webp`, `Gallery ${index + 1}`),
  );
  const rooms = Array.from({ length: 3 }, (_, roomIndex) => ({
    ...base.rooms[0],
    images: Array.from({ length: 3 }, (_, imageIndex) =>
      media(
        900 + roomIndex * 3 + imageIndex,
        `/api/media/file/sage-room-${roomIndex + 1}-${imageIndex + 1}.webp`,
        `Room ${roomIndex + 1} image ${imageIndex + 1}`,
      ),
    ),
    key: `sage-room-${roomIndex + 1}`,
    name: `SAGE room ${roomIndex + 1}`,
  }));
  const result = mapCmsPropertyPageData(
    property({
      booking: {
        mode: "booking",
        provider: "bookmystay",
        providerPropertyId: "41418",
      },
      galleryImages,
      heroImages,
      relatedProperties: [
        { propertyType: "hotel", slug: "ar-suites-sohna-road" },
        { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
        { propertyType: "hotel", slug: "ahuja-residences-gcr" },
      ],
      rooms,
      slug: "ahuja-residency-sage",
    }),
  );

  assert.deepEqual(result.booking, {
    hotelId: "41418",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 8);
  assert.equal(result.property.galleryImages.length, 13);
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3, 3, 3],
  );
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
});

test("maps GCR's complete media and BookMyStay contract from Payload", () => {
  const heroImages = Array.from({ length: 6 }, (_, index) =>
    media(
      1000 + index,
      `/api/media/file/gcr-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 13 }, (_, index) =>
    media(
      1100 + index,
      `/api/media/file/gcr-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const result = mapCmsPropertyPageData(
    property({
      booking: {
        mode: "booking",
        provider: "bookmystay",
        providerPropertyId: "41419",
      },
      galleryImages,
      heroImages,
      relatedProperties: [],
      rooms: [],
      slug: "ahuja-residences-gcr",
    }),
  );

  assert.deepEqual(result.booking, {
    hotelId: "41419",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 6);
  assert.equal(result.property.galleryImages.length, 13);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.deepEqual(result.property.roomTypes, []);
});

test("maps HAYs AIR's complete media, related-card, and BookMyStay contracts from Payload", () => {
  const heroImages = Array.from({ length: 9 }, (_, index) =>
    media(
      1200 + index,
      `/api/media/file/hays-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 13 }, (_, index) =>
    media(
      1300 + index,
      `/api/media/file/hays-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const result = mapCmsPropertyPageData(
    property({
      booking: {
        mode: "booking",
        provider: "bookmystay",
        providerPropertyId: "41420",
      },
      galleryImages,
      heroImages,
      relatedProperties: [
        { propertyType: "hotel", slug: "ar-suites-sohna-road" },
        { propertyType: "hotel", slug: "ahuja-residences-gcr" },
        {
          propertyType: "service-apartment",
          slug: "the-crest-velachery-chennai",
        },
      ],
      rooms: [],
      slug: "hays-air-by-ahuja-residences",
    }),
  );

  assert.deepEqual(result.booking, {
    hotelId: "41420",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 9);
  assert.equal(result.property.galleryImages.length, 13);
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    {
      propertyType: "service-apartment",
      slug: "the-crest-velachery-chennai",
    },
  ]);
  assert.deepEqual(result.property.roomTypes, []);
});

test("maps Fontana Bay's complete media, room, related-card, and BookMyStay contracts from Payload", () => {
  const heroImages = Array.from({ length: 10 }, (_, index) =>
    media(
      1400 + index,
      `/api/media/file/fontana-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(
      1500 + index,
      `/api/media/file/fontana-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const roomImages = Array.from({ length: 6 }, (_, index) =>
    media(
      1600 + index,
      `/api/media/file/fontana-room-${index + 1}.webp`,
      `Room ${index + 1}`,
    ),
  );
  const result = mapCmsPropertyPageData(
    property({
      booking: {
        mode: "booking",
        provider: "bookmystay",
        providerPropertyId: "41411",
      },
      galleryImages,
      heroImages,
      relatedProperties: [
        { propertyType: "hotel", slug: "ar-suites-sohna-road" },
        { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
        { propertyType: "hotel", slug: "ahuja-residences-gcr" },
      ],
      rooms: [
        {
          description: "285 sq ft",
          features: [{ label: "Double Bed" }],
          images: roomImages.slice(0, 3),
          key: "room-1",
          name: "Deluxe Room",
        },
        {
          description: "468 sq ft",
          features: [{ label: "Double Bed" }],
          images: roomImages.slice(3),
          key: "room-2",
          name: "Suite Room",
        },
      ],
      slug: "ar-suites-fontana-bay",
    }),
  );

  assert.deepEqual(result.booking, {
    hotelId: "41411",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 10);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3, 3],
  );
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
});

test("maps Jewels Royale's complete media, room, related-card, and SynXis contracts from Payload", () => {
  const heroImages = Array.from({ length: 11 }, (_, index) =>
    media(
      1700 + index,
      `/api/media/file/jewels-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(
      1800 + index,
      `/api/media/file/jewels-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const roomImages = Array.from({ length: 6 }, (_, index) =>
    media(
      1900 + index,
      `/api/media/file/jewels-room-${index + 1}.webp`,
      `Room ${index + 1}`,
    ),
  );
  const result = mapCmsPropertyPageData(
    property({
      booking: {
        mode: "booking",
        provider: "synxis",
        providerChainId: "34682",
        providerPropertyId: "96787",
      },
      galleryImages,
      heroImages,
      relatedProperties: [
        { propertyType: "hotel", slug: "ar-suites-sohna-road" },
        { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
        { propertyType: "hotel", slug: "ahuja-residences-gcr" },
      ],
      rooms: [
        {
          description: "250 sq ft",
          features: [{ label: "Double Bed" }],
          images: roomImages.slice(0, 3),
          key: "room-1",
          name: "Studio Room",
        },
        {
          description: "450 sq ft",
          features: [{ label: "Double Bed" }],
          images: roomImages.slice(3),
          key: "room-2",
          name: "Suite Room",
        },
      ],
      slug: "ar-suites-jewels-royale",
    }),
  );

  assert.deepEqual(result.booking, {
    chainId: "34682",
    hotelId: "96787",
    provider: "synxis",
  });
  assert.equal(result.property.heroImages.length, 11);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3, 3],
  );
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
});

test("maps Parklane's complete media, room, related-card, and BookMyStay contracts from Payload", () => {
  const heroImages = Array.from({ length: 10 }, (_, index) =>
    media(
      2000 + index,
      `/api/media/file/parklane-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(
      2100 + index,
      `/api/media/file/parklane-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const roomImages = Array.from({ length: 6 }, (_, index) =>
    media(
      2200 + index,
      `/api/media/file/parklane-room-${index + 1}.webp`,
      `Room ${index + 1}`,
    ),
  );
  const document = property({
    booking: {
      mode: "booking",
      provider: "bookmystay",
      providerPropertyId: "41405",
    },
    galleryImages,
    heroImages,
    listingImage: media(
      2300,
      "/api/media/file/parklane-listing.webp",
      "Listing",
    ),
    listingTitle: "Ahuja Residency PARKLANE – Gurugram",
    relatedProperties: [
      { propertyType: "hotel", slug: "ar-suites-sohna-road" },
      { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
      { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    ],
    rooms: [
      {
        description: "300 sq ft",
        features: [{ label: "Double Bed" }],
        images: roomImages.slice(0, 3),
        key: "room-1",
        name: "Deluxe Room",
      },
      {
        description: "520 sq ft",
        features: [{ label: "Double Bed" }],
        images: roomImages.slice(3),
        key: "room-2",
        name: "Suite Room",
      },
    ],
    slug: "ahuja-residency-parklane",
    sortOrder: 2,
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.deepEqual(result.booking, {
    hotelId: "41405",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 10);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3, 3],
  );
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
  assert.equal(listing.slug, "ahuja-residency-parklane");
  assert.equal(listing.sortOrder, 2);
});

test("maps City Centre's complete media, related-card, and BookMyStay contracts from Payload", () => {
  const heroImages = Array.from({ length: 10 }, (_, index) =>
    media(
      2400 + index,
      `/api/media/file/city-centre-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(
      2500 + index,
      `/api/media/file/city-centre-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const document = property({
    booking: {
      mode: "booking",
      provider: "bookmystay",
      providerPropertyId: "69869",
    },
    galleryImages,
    heroImages,
    listingImage: media(
      2600,
      "/api/media/file/city-centre-listing.webp",
      "Listing",
    ),
    listingTitle: "Ahuja Residency CITY CENTRE – Gurugram",
    relatedProperties: [
      { propertyType: "hotel", slug: "ar-suites-sohna-road" },
      { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
      { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    ],
    rooms: [],
    slug: "ahuja-residency-city-centre",
    sortOrder: 3,
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.deepEqual(result.booking, {
    hotelId: "69869",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 10);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
  assert.equal(listing.slug, "ahuja-residency-city-centre");
  assert.equal(listing.sortOrder, 3);
});

test("maps Cybercity 2's complete media, room, related-card, and BookMyStay contracts from Payload", () => {
  const heroImages = Array.from({ length: 7 }, (_, index) =>
    media(
      2700 + index,
      `/api/media/file/cybercity-2-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(
      2800 + index,
      `/api/media/file/cybercity-2-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const roomImages = Array.from({ length: 3 }, (_, index) =>
    media(
      2900 + index,
      `/api/media/file/cybercity-2-room-${index + 1}.webp`,
      `Room ${index + 1}`,
    ),
  );
  const document = property({
    booking: {
      mode: "booking",
      provider: "bookmystay",
      providerPropertyId: "41413",
    },
    galleryImages,
    heroImages,
    listingImage: media(
      3000,
      "/api/media/file/cybercity-2-listing.webp",
      "Listing",
    ),
    listingTitle: "Ahuja Residency CYBERCITY-2 – Gurugram",
    relatedProperties: [
      { propertyType: "hotel", slug: "ar-suites-sohna-road" },
      { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
      { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    ],
    rooms: [
      {
        description: "290 sq ft",
        features: [{ label: "Single Bed" }, { label: "Double Bed" }],
        images: roomImages,
        key: "deluxe-room",
        name: "Deluxe Room",
      },
    ],
    slug: "ahuja-residency-cybercity-2",
    sortOrder: 8,
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.deepEqual(result.booking, {
    hotelId: "41413",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 7);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3],
  );
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
  assert.equal(listing.slug, "ahuja-residency-cybercity-2");
  assert.equal(listing.sortOrder, 8);
});

test("maps DLF Phase 2's complete media, room, related-card, and BookMyStay contracts from Payload", () => {
  const heroImages = Array.from({ length: 11 }, (_, index) =>
    media(
      3100 + index,
      `/api/media/file/dlf-phase-2-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(
      3200 + index,
      `/api/media/file/dlf-phase-2-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const roomImages = Array.from({ length: 6 }, (_, index) =>
    media(
      3300 + index,
      `/api/media/file/dlf-phase-2-room-${index + 1}.webp`,
      `Room ${index + 1}`,
    ),
  );
  const document = property({
    booking: {
      mode: "booking",
      provider: "bookmystay",
      providerPropertyId: "41415",
    },
    galleryImages,
    heroImages,
    listingImage: media(
      3400,
      "/api/media/file/dlf-phase-2-listing.webp",
      "Listing",
    ),
    listingTitle: "Ahuja Residency DLF PHASE-2 – Gurugram",
    relatedProperties: [
      { propertyType: "hotel", slug: "ar-suites-sohna-road" },
      { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
      { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    ],
    rooms: [
      {
        description: "240 sq ft",
        features: [{ label: "Single Bed" }, { label: "Double Bed" }],
        images: roomImages.slice(0, 3),
        key: "deluxe-room",
        name: "Deluxe Room",
      },
      {
        description: "400 sq ft",
        features: [{ label: "Single Bed" }, { label: "Double Bed" }],
        images: roomImages.slice(3),
        key: "executive-suite",
        name: "Executive Suite",
      },
    ],
    slug: "ahuja-residency-dlf-phase-2",
    sortOrder: 9,
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.deepEqual(result.booking, {
    hotelId: "41415",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 11);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3, 3],
  );
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
  assert.equal(listing.slug, "ahuja-residency-dlf-phase-2");
  assert.equal(listing.sortOrder, 9);
});

test("maps Mayfield's complete media, amenity, room, related-card, and BookMyStay contracts from Payload", () => {
  const heroImages = Array.from({ length: 8 }, (_, index) =>
    media(
      3500 + index,
      `/api/media/file/mayfield-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(
      3600 + index,
      `/api/media/file/mayfield-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const roomImages = Array.from({ length: 3 }, (_, index) =>
    media(
      3700 + index,
      `/api/media/file/mayfield-room-${index + 1}.webp`,
      `Room ${index + 1}`,
    ),
  );
  const document = property({
    booking: {
      mode: "booking",
      provider: "bookmystay",
      providerPropertyId: "41416",
    },
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 21 }, (_, index) =>
          amenity(3800 + index, `mayfield-hotel-${index + 1}`),
        ),
        title: "Hotel Amenities",
      },
      {
        amenities: Array.from({ length: 10 }, (_, index) =>
          amenity(3900 + index, `mayfield-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages,
    heroImages,
    listingImage: media(4000, "/api/media/file/mayfield-listing.webp", "Listing"),
    listingTitle: "Ahuja Residency Mayfield Garden – Gurugram",
    nearbyGroups: [
      {
        heading: "Top Attractions",
        places: Array.from({ length: 8 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Attraction ${index + 1}`,
        })),
      },
      {
        heading: "Public Transport",
        places: Array.from({ length: 4 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Transport ${index + 1}`,
        })),
      },
      {
        heading: "Nearest Airports",
        places: Array.from({ length: 2 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Airport ${index + 1}`,
        })),
      },
    ],
    relatedProperties: [
      { propertyType: "hotel", slug: "ar-suites-sohna-road" },
      { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
      { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    ],
    rooms: [
      {
        description: "275 sq ft",
        features: [{ label: "Single Bed" }, { label: "Double Bed" }],
        images: roomImages,
        key: "superior-room",
        name: "Superior Room",
      },
    ],
    slug: "ahuja-residency-mayfield-garden",
    sortOrder: 10,
    testimonials: Array.from({ length: 4 }, (_, index) => ({
      _status: "published",
      author: `Guest ${index + 1}`,
      createdAt: now,
      id: 4100 + index,
      key: `mayfield-guest-${index + 1}`,
      quote: `Quote ${index + 1}`,
      rating: 5,
      updatedAt: now,
    })),
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.deepEqual(result.booking, {
    hotelId: "41416",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 8);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.featureGroups.map(({ items }) => items.length),
    [21, 10],
  );
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3],
  );
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [8, 4, 2],
  );
  assert.equal(result.property.faqs.length, 0);
  assert.equal(result.property.testimonials.length, 4);
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
  assert.equal(listing.slug, "ahuja-residency-mayfield-garden");
  assert.equal(listing.sortOrder, 10);
});

test("maps Cyber City 1's complete media, content, related-card, and BookMyStay contracts from Payload", () => {
  const heroImages = Array.from({ length: 9 }, (_, index) =>
    media(
      4200 + index,
      `/api/media/file/cyber-city-1-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  const galleryImages = Array.from({ length: 4 }, (_, index) =>
    media(
      4300 + index,
      `/api/media/file/cyber-city-1-gallery-${index + 1}.webp`,
      `Gallery ${index + 1}`,
    ),
  );
  const roomImages = Array.from({ length: 3 }, (_, index) =>
    media(
      4400 + index,
      `/api/media/file/cyber-city-1-room-${index + 1}.webp`,
      `Room ${index + 1}`,
    ),
  );
  const document = property({
    booking: {
      mode: "booking",
      provider: "bookmystay",
      providerPropertyId: "41417",
    },
    faqs: Array.from({ length: 3 }, (_, index) => ({
      _status: "published",
      answer: `Answer ${index + 1}`,
      createdAt: now,
      id: 4500 + index,
      key: `cyber-city-1-faq-${index + 1}`,
      question: `Question ${index + 1}`,
      updatedAt: now,
    })),
    featureGroups: [
      {
        amenities: Array.from({ length: 16 }, (_, index) =>
          amenity(4600 + index, `cyber-city-1-hotel-${index + 1}`),
        ),
        title: "Hotel Amenities",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(4700 + index, `cyber-city-1-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages,
    heroImages,
    listingImage: media(
      4800,
      "/api/media/file/cyber-city-1-listing.webp",
      "Listing",
    ),
    listingTitle: "Ahuja Residency CYBERCITY-1 – Gurugram",
    nearbyGroups: [5, 5, 4, 2].map((count, groupIndex) => ({
        heading: `Nearby ${groupIndex + 1}`,
        places: Array.from({ length: count }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${groupIndex + 1}-${index + 1}`,
        })),
      })),
    relatedProperties: [
      { propertyType: "hotel", slug: "ar-suites-sohna-road" },
      { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
      { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    ],
    rooms: [
      {
        description: "500 sq ft",
        features: [{ label: "Single Bed" }, { label: "Double Bed" }],
        images: roomImages,
        key: "superior-room",
        name: "Superior Room",
      },
    ],
    slug: "ahuja-residency-cyber-city-1",
    sortOrder: 11,
    testimonials: Array.from({ length: 4 }, (_, index) => ({
      _status: "published",
      author: `Guest ${index + 1}`,
      createdAt: now,
      id: 4900 + index,
      key: `cyber-city-1-guest-${index + 1}`,
      quote: `Quote ${index + 1}`,
      rating: 5,
      updatedAt: now,
    })),
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.deepEqual(result.booking, {
    hotelId: "41417",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 9);
  assert.equal(result.property.galleryImages.length, 4);
  assert.deepEqual(
    result.property.featureGroups.map(({ items }) => items.length),
    [16, 6],
  );
  assert.deepEqual(
    result.property.roomTypes.map(({ images }) => images.length),
    [3],
  );
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [5, 5, 4, 2],
  );
  assert.equal(result.property.faqs.length, 3);
  assert.equal(result.property.testimonials.length, 4);
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
  assert.equal(listing.slug, "ahuja-residency-cyber-city-1");
  assert.equal(listing.sortOrder, 11);
});

test("maps AR Suites Sohna Road's complete media, related-card, and BookMyStay contracts from Payload", () => {
  const listingImage = media(
    5000,
    "/api/media/file/ar-suites-sohna-road-4.webp",
    "AR Suites Sohna Road",
  );
  const heroImages = Array.from({ length: 6 }, (_, index) =>
    media(
      5300 + index,
      `/api/media/file/sohna-road-hero-${index + 1}.webp`,
      `Hero ${index + 1}`,
    ),
  );
  heroImages[1] = listingImage;
  const document = property({
    booking: {
      mode: "booking",
      provider: "bookmystay",
      providerPropertyId: "41421",
    },
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 14 }, (_, index) =>
          amenity(5100 + index, `sohna-road-hotel-${index + 1}`),
        ),
        title: "Hotel Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: Array.from({ length: 13 }, (_, index) =>
      media(
        5200 + index,
        `/api/media/file/sohna-road-gallery-${index + 1}.webp`,
        `Gallery ${index + 1}`,
      ),
    ),
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "AR Suites Sohna Road",
    mapEmbedUrl: "https://www.google.com/maps/embed/sohna-road",
    nearbyGroups: [],
    relatedProperties: [
      { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
      { propertyType: "hotel", slug: "ahuja-residences-gcr" },
      {
        propertyType: "service-apartment",
        slug: "the-crest-velachery-chennai",
      },
    ],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "AR Suites Sohna Road - Ahuja Residences",
    },
    slug: "ar-suites-sohna-road",
    sortOrder: 15,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.deepEqual(result.booking, {
    hotelId: "41421",
    provider: "bookmystay",
  });
  assert.equal(result.property.heroImages.length, 6);
  assert.equal(
    result.property.heroImages[1].url,
    "/api/media/file/ar-suites-sohna-road-4.webp",
  );
  assert.equal(result.property.heroImages[1].url, listing.image);
  assert.equal(result.property.heroImages[1].url, result.property.seo.image);
  assert.equal(result.property.galleryImages.length, 13);
  assert.deepEqual(
    result.property.featureGroups.map(({ items }) => items.length),
    [14],
  );
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.surroundings, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    {
      propertyType: "service-apartment",
      slug: "the-crest-velachery-chennai",
    },
  ]);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.slug, "ar-suites-sohna-road");
  assert.equal(listing.sortOrder, 15);
});

test("maps Mahindra Luminare's complete media, content, and enquiry contracts from Payload", () => {
  const listingImage = media(
    5400,
    "/api/media/file/luminare.webp",
    "Mahindra Luminare",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 5401,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", text: "Location" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Living spaces" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "heading", level: "4", text: "Exclusivity" },
      { blockType: "paragraph", text: "Balconies" },
      { blockType: "paragraph", text: "Community" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 8 }, (_, index) =>
          amenity(5500 + index, `mahindra-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 4 }, (_, index) =>
          amenity(5600 + index, `mahindra-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages: Array.from({ length: 5 }, (_, index) =>
      media(
        5700 + index,
        `/api/media/file/mahindra-hero-${index + 1}.webp`,
        `Mahindra hero ${index + 1}`,
      ),
    ),
    listingImage,
    listingTitle: "Mahindra Luminare – Gurugram",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 6 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
      {
        heading: "Nearest Airports",
        places: [{ distance: "21 km", name: "Airport" }],
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "Mahindra Luminare",
    },
    slug: "mahindra-luminare",
    sortOrder: 1,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.equal(result.property.heroImages.length, 5);
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(
    result.property.featureGroups.map(({ items }) => items.length),
    [8, 4],
  );
  assert.equal(result.property.detailBlocks.length, 9);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [6, 1],
  );
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(listing.image, result.property.seo.image);
  assert.equal(listing.slug, "mahindra-luminare");
  assert.equal(listing.sortOrder, 1);
});

test("maps The Room's visible media, content, and enquiry contracts from Payload", () => {
  const listingImage = media(
    5800,
    "/api/media/file/The-Rooms-.webp",
    "Exterior of The Room at Central Park II behind a palm tree in Gurugram",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 5801,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", text: "Facilities" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Apartments" },
      { blockType: "paragraph", text: "Location" },
      { blockType: "heading", level: "4", text: "Why stay" },
      { blockType: "paragraph", text: "Retail and dining" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 13 }, (_, index) =>
          amenity(5900 + index, `the-room-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 10 }, (_, index) =>
          amenity(6000 + index, `the-room-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(6100 + index, `the-room-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages: [listingImage],
    listingImage,
    listingTitle: "The Room – Central Park II – Gurugram",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 5 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "The Room",
    },
    slug: "the-room-central-park-ii",
    sortOrder: 10,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.equal(result.property.heroImages.length, 1);
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(
    result.property.featureGroups.map(({ items }) => items.length),
    [13, 10, 6],
  );
  assert.equal(result.property.detailBlocks.length, 8);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [5],
  );
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.slug, "the-room-central-park-ii");
  assert.equal(listing.sortOrder, 10);
});

test("maps La Lagune's visible media, content, and enquiry contracts from Payload", () => {
  const heroUrls = [
    "/api/media/file/Copy-of-DSC00520-scaled.jpg",
    "/api/media/file/Copy-of-DSC00569-scaled.jpg",
    "/api/media/file/Copy-of-DSC00585-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00515-scaled.jpg",
    "/api/media/file/Copy-of-DSC00485-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00437-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00425-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00414-scaled.jpg",
    "/api/media/file/Copy-of-DSC00395-scaled.jpg",
    "/api/media/file/Copy-of-DSC00379-scaled.jpg",
    "/api/media/file/Copy-of-DSC00366-scaled.jpg",
    "/api/media/file/Copy-of-DSC00338-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00293-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00277-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00260-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00252-copy-scaled.jpg",
  ];
  const listingImage = media(
    6200,
    "/api/media/file/Copy-of-DSC01129-1-scaled.jpg",
    "Living room with beige seating, a coffee table and television",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 6201,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", text: "Location" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Living spaces" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "paragraph", text: "Convenience" },
      { blockType: "paragraph", text: "Long stays" },
      { blockType: "heading", level: "4", text: "Design" },
      { blockType: "paragraph", text: "Architecture" },
      { blockType: "paragraph", text: "Wellness" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 14 }, (_, index) =>
          amenity(6300 + index, `la-lagune-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 10 }, (_, index) =>
          amenity(6400 + index, `la-lagune-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(6500 + index, `la-lagune-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages: heroUrls.map((url, index) =>
      media(6600 + index, url, `La Lagune hero ${index + 1}`),
    ),
    listingImage,
    listingTitle: "La-Lagune Gurugram",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 8 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "La Lagune",
    },
    slug: "la-lagune-gurugram",
    sortOrder: 11,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(
    result.property.featureGroups.map(({ items }) => items.length),
    [14, 10, 6],
  );
  assert.equal(result.property.detailBlocks.length, 11);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [8],
  );
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.image, result.property.seo.image);
  assert.equal(listing.slug, "la-lagune-gurugram");
  assert.equal(listing.sortOrder, 11);
});

test("maps Castle Rock's visible media, content, and enquiry contracts from Payload", () => {
  const heroUrls = [
    "/api/media/file/banner-1.webp",
    "/api/media/file/dr1.jpeg",
    "/api/media/file/WhatsApp-Image-2025-01-16-at-11.00.57-2.jpeg",
    "/api/media/file/WhatsApp-Image-2025-01-16-at-10.59.38.jpeg",
    "/api/media/file/WhatsApp-Image-2025-01-16-at-11.00.56.jpeg",
    "/api/media/file/BR1.jpeg",
  ];
  const listingImage = media(
    6700,
    heroUrls[0],
    "Hiranandani Gardens towers with Powai Hills in the background",
  );
  const heroImages = [
    listingImage,
    ...heroUrls
      .slice(1)
      .map((url, index) => media(6701 + index, url, `Castle hero ${index + 2}`)),
  ];
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 6800,
      name: "Mumbai",
      slug: "mumbai",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", text: "Location" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Apartments" },
      { blockType: "heading", level: "4", text: "Why stay" },
      { blockType: "paragraph", text: "Amenities" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 14 }, (_, index) =>
          amenity(6900 + index, `castle-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 12 }, (_, index) =>
          amenity(7000 + index, `castle-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 7 }, (_, index) =>
          amenity(7100 + index, `castle-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "Castle Rock Hiranandani Mumbai",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 9 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "Castle Rock",
    },
    slug: "castle-rock-hiranandani-mumbai",
    sortOrder: 12,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 14],
      ["Safety & Infrastructure", 12],
      ["Room Amenities", 7],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 7);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [9],
  );
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Mumbai");
  assert.equal(listing.slug, "castle-rock-hiranandani-mumbai");
  assert.equal(listing.sortOrder, 12);
});

test("maps Metrozone's live media, related-card, content, and enquiry contracts from Payload", () => {
  const heroUrls = [
    "/api/media/file/Banner.jpg",
    "/api/media/file/2-1.jpg",
    "/api/media/file/8.jpg",
    "/api/media/file/7.jpg",
    "/api/media/file/6.jpg",
    "/api/media/file/4.jpg",
  ];
  const heroAlts = [
    "Apartment towers surrounding a landscaped courtyard at The Metrozone in Chennai",
    "Curved apartment tower with balconies at The Metrozone in Chennai",
    "Gym with treadmills and weight-training equipment at The Metrozone in Chennai",
    "Dining lounge with rows of tables and chairs at The Metrozone in Chennai",
    "Living room with white sofas, dining table and large windows at The Metrozone in Chennai",
    "Bright living room with cream sofas and floor-to-ceiling windows at The Metrozone in Chennai",
  ];
  const listingImage = media(7200, heroUrls[0], heroAlts[0]);
  const heroImages = [
    listingImage,
    ...heroUrls
      .slice(1)
      .map((url, index) => media(7201 + index, url, heroAlts[index + 1])),
  ];
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 7300,
      name: "Chennai",
      slug: "chennai",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", text: "Finishes" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Location" },
      { blockType: "paragraph", text: "Units" },
      { blockType: "paragraph", lead: "Address –", text: "Address" },
      { blockType: "heading", level: "4", text: "Why stay" },
      { blockType: "paragraph", text: "Amenities" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 15 }, (_, index) =>
          amenity(7400 + index, `metrozone-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 11 }, (_, index) =>
          amenity(7500 + index, `metrozone-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 8 }, (_, index) =>
          amenity(7600 + index, `metrozone-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "The Metrozone by Ozone Group Chennai",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 4 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [
      { propertyType: "hotel", slug: "ar-suites-sohna-road" },
      { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
      { propertyType: "hotel", slug: "ahuja-residences-gcr" },
    ],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "Metrozone",
    },
    slug: "the-metrozone-by-ozone-group-chennai",
    sortOrder: 14,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.deepEqual(
    result.property.heroImages.map(({ alt }) => alt),
    heroAlts,
  );
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 15],
      ["Safety & Infrastructure", 11],
      ["Room Amenities", 8],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 9);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [4],
  );
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, [
    { propertyType: "hotel", slug: "ar-suites-sohna-road" },
    { propertyType: "hotel", slug: "hays-air-by-ahuja-residences" },
    { propertyType: "hotel", slug: "ahuja-residences-gcr" },
  ]);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Chennai");
  assert.equal(listing.slug, "the-metrozone-by-ozone-group-chennai");
  assert.equal(listing.sortOrder, 14);
});

test("maps Suncity Platinum Towers' visible media, content, and enquiry contracts from Payload", () => {
  const heroImage = media(
    8800,
    "/api/media/file/Platinum-Tower-.jpg",
    "Marble-lined entrance lobby at Suncity Platinum Towers in Gurugram",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 8900,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", lead: "Suncity", text: "Introduction" },
      { blockType: "paragraph", text: "Apartments" },
      { blockType: "paragraph", text: "Location" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Clubhouse" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "paragraph", text: "Infrastructure" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 21 }, (_, index) =>
          amenity(9000 + index, `suncity-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 11 }, (_, index) =>
          amenity(9100 + index, `suncity-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 7 }, (_, index) =>
          amenity(9200 + index, `suncity-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages: [heroImage],
    listingImage: heroImage,
    listingTitle: "Suncity Platinum Towers – Gurugram",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "Walking Distance From Iffco Chowk",
        places: Array.from({ length: 7 }, (_, index) => ({
          distance: `${index + 1} min`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: heroImage,
      title: "Suncity Platinum Towers",
    },
    slug: "suncity-platinum-towers",
    sortOrder: 8,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 21],
      ["Safety & Infrastructure", 11],
      ["Room Amenities", 7],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 8);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [7],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.slug, "suncity-platinum-towers");
  assert.equal(listing.sortOrder, 8);
});

test("maps Defence Colony's shared hero media and visible enquiry content from Payload", () => {
  const heroUrls = [
    "/api/media/file/Copy-of-DSC00520-scaled.jpg",
    "/api/media/file/Copy-of-DSC00569-scaled.jpg",
    "/api/media/file/Copy-of-DSC00585-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00515-scaled.jpg",
    "/api/media/file/Copy-of-DSC00485-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00437-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00425-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00414-scaled.jpg",
    "/api/media/file/Copy-of-DSC00395-scaled.jpg",
    "/api/media/file/Copy-of-DSC00379-scaled.jpg",
    "/api/media/file/Copy-of-DSC00366-scaled.jpg",
    "/api/media/file/Copy-of-DSC00338-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00293-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00277-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00260-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00252-copy-scaled.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(9300 + index, url, `Defence Colony hero ${index + 1}`),
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 9400,
      name: "Delhi",
      slug: "delhi",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "heading", level: "4", text: "Independent homes" },
      { blockType: "paragraph", text: "Bungalows" },
      { blockType: "heading", level: "4", text: "Builder floors" },
      { blockType: "paragraph", text: "Apartments" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 8 }, (_, index) =>
          amenity(9500 + index, `defence-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(9600 + index, `defence-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage: heroImages[0],
    listingTitle: "DEFENCE COLONY – DELHI",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 5 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: heroImages[0],
      title: "Defence Colony",
    },
    slug: "defence-colony-delhi",
    sortOrder: 16,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Safety & Infrastructure", 8],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 6);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [5],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Delhi");
  assert.equal(listing.slug, "defence-colony-delhi");
  assert.equal(listing.sortOrder, 16);
});

test("maps Vasant Vihar's shared hero media and visible enquiry content from Payload", () => {
  const heroUrls = [
    "/api/media/file/Copy-of-DSC00520-scaled.jpg",
    "/api/media/file/Copy-of-DSC00569-scaled.jpg",
    "/api/media/file/Copy-of-DSC00585-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00515-scaled.jpg",
    "/api/media/file/Copy-of-DSC00485-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00437-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00425-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00414-scaled.jpg",
    "/api/media/file/Copy-of-DSC00395-scaled.jpg",
    "/api/media/file/Copy-of-DSC00379-scaled.jpg",
    "/api/media/file/Copy-of-DSC00366-scaled.jpg",
    "/api/media/file/Copy-of-DSC00338-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00293-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00277-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00260-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00252-copy-scaled.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(9700 + index, url, `Vasant Vihar hero ${index + 1}`),
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 9800,
      name: "Delhi",
      slug: "delhi",
      updatedAt: now,
    },
    detailBlocks: Array.from({ length: 14 }, (_, index) =>
      index % 2 === 0
        ? { blockType: "heading", level: index === 0 || index === 8 ? "3" : "4", text: `Heading ${index}` }
        : { blockType: "paragraph", text: `Paragraph ${index}` },
    ),
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 9 }, (_, index) =>
          amenity(9900 + index, `vasant-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(10000 + index, `vasant-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage: heroImages[12],
    listingTitle: "VASANT VIHAR – DELHI",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 4 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: heroImages[12],
      title: "Vasant Vihar",
    },
    slug: "vasant-vihar-delhi",
    sortOrder: 17,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(result.property.heroImages[12].url, listing.image);
  assert.equal(result.property.heroImages[12].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Safety & Infrastructure", 9],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 14);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [4],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Delhi");
  assert.equal(listing.slug, "vasant-vihar-delhi");
  assert.equal(listing.sortOrder, 17);
});

test("maps 78@Gokuldham's six-image hero and visible enquiry content from Payload", () => {
  const heroUrls = [
    "/api/media/file/facad.jpg",
    "/api/media/file/poolarea.jpg",
    "/api/media/file/1-1.jpg",
    "/api/media/file/living.jpg",
    "/api/media/file/bedroom-1.jpg",
    "/api/media/file/kitchen.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(10100 + index, url, `78@Gokuldham hero ${index + 1}`),
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 10200,
      name: "Ahmedabad",
      slug: "ahmedabad",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Apartments" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "paragraph", text: "Services" },
      { blockType: "paragraph", text: "Stays" },
      { blockType: "heading", level: "4", text: "Why stay" },
      { blockType: "paragraph", text: "Welcome" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 9 }, (_, index) =>
          amenity(10300 + index, `gokuldham-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 9 }, (_, index) =>
          amenity(10400 + index, `gokuldham-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(10500 + index, `gokuldham-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage: heroImages[0],
    listingTitle: "78@Gokuldham – Ahmedabad",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 7 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: heroImages[0],
      title: "78@Gokuldham",
    },
    slug: "78gokuldham-ahmedabad",
    sortOrder: 19,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 9],
      ["Safety & Infrastructure", 9],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 9);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [7],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Ahmedabad");
  assert.equal(listing.slug, "78gokuldham-ahmedabad");
  assert.equal(listing.sortOrder, 19);
});

test("maps ONE49's three-image hero and visible enquiry content from Payload", () => {
  const heroUrls = [
    "/api/media/file/ONE49-road-view-top.jpg",
    "/api/media/file/ONE49-deck-view-render.jpg",
    "/api/media/file/ONE49-pool-view-render.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(10700 + index, url, `ONE49 hero ${index + 1}`),
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 10800,
      name: "Ahmedabad",
      slug: "ahmedabad",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Apartments" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "heading", level: "4", text: "Why stay" },
      { blockType: "paragraph", text: "Comforts" },
      { blockType: "paragraph", text: "Services" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 5 }, (_, index) =>
          amenity(10900 + index, `one49-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 12 }, (_, index) =>
          amenity(11000 + index, `one49-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(11100 + index, `one49-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage: heroImages[0],
    listingTitle: "ONE49 – Ahmedabad",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "Top International Schools",
        places: Array.from({ length: 3 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `School ${index + 1}`,
        })),
      },
      {
        heading: "Healthcare",
        places: [{ distance: "4 km", name: "Hospital" }],
      },
      {
        heading: "Shopping",
        places: Array.from({ length: 2 }, (_, index) => ({
          distance: `${index + 5} km`,
          name: `Mall ${index + 1}`,
        })),
      },
      {
        heading: "Groceries",
        places: [{ distance: "7 km", name: "Groceries" }],
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: heroImages[0],
      title: "ONE49",
    },
    slug: "one49-ahmedabad",
    sortOrder: 21,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 5],
      ["Safety & Infrastructure", 12],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 8);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [3, 1, 2, 1],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Ahmedabad");
  assert.equal(listing.slug, "one49-ahmedabad");
  assert.equal(listing.sortOrder, 21);
});

test("maps Shanti Niketan's shared hero, content, and enquiry contracts from Payload", () => {
  const heroUrls = [
    "/api/media/file/Copy-of-DSC00520-scaled.jpg",
    "/api/media/file/Copy-of-DSC00569-scaled.jpg",
    "/api/media/file/Copy-of-DSC00585-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00515-scaled.jpg",
    "/api/media/file/Copy-of-DSC00485-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00437-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00425-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00414-scaled.jpg",
    "/api/media/file/Copy-of-DSC00395-scaled.jpg",
    "/api/media/file/Copy-of-DSC00379-scaled.jpg",
    "/api/media/file/Copy-of-DSC00366-scaled.jpg",
    "/api/media/file/Copy-of-DSC00338-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00293-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00277-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00260-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00252-copy-scaled.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(11200 + index, url, `Shanti hero ${index + 1}`),
  );
  const listingImage = media(
    11300,
    "/api/media/file/Copy-of-DSC01219-1-scaled.jpg",
    "Shanti Niketan living and dining room",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 11400,
      name: "Delhi",
      slug: "delhi",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", lead: "Demographics", text: "Residents" },
      { blockType: "paragraph", lead: "Community", text: "Community" },
      { blockType: "paragraph", lead: "Culture", text: "Culture" },
      { blockType: "heading", level: "3", text: "Housing" },
      { blockType: "paragraph", text: "Overview" },
      { blockType: "paragraph", lead: "Homes", text: "Homes" },
      { blockType: "paragraph", lead: "Floors", text: "Floors" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: [amenity(11500, "shanti-hotel-intercom")],
        title: "Hotel Amenities",
      },
      {
        amenities: Array.from({ length: 9 }, (_, index) =>
          amenity(11600 + index, `shanti-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(11700 + index, `shanti-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "Shanti Niketan – Delhi",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 4 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Nearby place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "Shanti Niketan",
    },
    slug: "shanti-niketan",
    sortOrder: 22,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(listing.image, result.property.seo.image);
  assert.notEqual(listing.image, result.property.heroImages[0].url);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Hotel Amenities", 1],
      ["Safety & Infrastructure", 9],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 9);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [4],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Delhi");
  assert.equal(listing.slug, "shanti-niketan");
  assert.equal(listing.sortOrder, 22);
});

test("maps Anand Niketan's shared hero and corrected neighbourhood content from Payload", () => {
  const heroUrls = [
    "/api/media/file/Copy-of-DSC00520-scaled.jpg",
    "/api/media/file/Copy-of-DSC00569-scaled.jpg",
    "/api/media/file/Copy-of-DSC00585-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00515-scaled.jpg",
    "/api/media/file/Copy-of-DSC00485-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00437-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00425-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00414-scaled.jpg",
    "/api/media/file/Copy-of-DSC00395-scaled.jpg",
    "/api/media/file/Copy-of-DSC00379-scaled.jpg",
    "/api/media/file/Copy-of-DSC00366-scaled.jpg",
    "/api/media/file/Copy-of-DSC00338-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00293-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00277-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00260-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC00252-copy-scaled.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(12800 + index, url, `Anand hero ${index + 1}`),
  );
  const listingImage = media(
    12900,
    "/api/media/file/Copy-of-DSC00825-1-scaled.jpg",
    "Anand Niketan bedroom",
  );
  const summary =
    "Anand Niketan has a modern yet culturally rich atmosphere. The presence of Embassies and international organizations adds a global touch to the local culture.";
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 13000,
      name: "Delhi",
      slug: "delhi",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About ANAND NIKETAN-Delhi" },
      { blockType: "paragraph", lead: "Demographics", text: "Residents" },
      { blockType: "paragraph", lead: "Community Engagement", text: "Community" },
      { blockType: "paragraph", lead: "Local Culture", text: summary },
      { blockType: "heading", level: "3", text: "Housing" },
      { blockType: "paragraph", text: "Overview" },
      { blockType: "paragraph", lead: "Homes", text: "Homes" },
      { blockType: "paragraph", lead: "Floors", text: "Floors" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: [amenity(13100, "anand-hotel-intercom")],
        title: "Hotel Amenities",
      },
      {
        amenities: Array.from({ length: 8 }, (_, index) =>
          amenity(13200 + index, `anand-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(13300 + index, `anand-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "Anand Niketan -DELHI",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "Surroundings",
        places: Array.from({ length: 4 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Nearby place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "Anand Niketan",
    },
    slug: "anand-niketan",
    sortOrder: 23,
    summary,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.equal(result.property.summary, summary);
  assert.doesNotMatch(result.property.summary, /Golf Links/i);
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(listing.image, result.property.seo.image);
  assert.ok(!heroUrls.includes(listing.image));
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Hotel Amenities", 1],
      ["Safety & Infrastructure", 8],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 8);
  assert.ok(
    result.property.detailBlocks.every(({ text }) => !/Golf Links/i.test(text)),
  );
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [4],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Delhi");
  assert.equal(listing.slug, "anand-niketan");
  assert.equal(listing.sortOrder, 23);
});

test("maps Emaar Digi Home's 18-image hero and corrected visible content from Payload", () => {
  const heroUrls = [
    "/api/media/file/Copy-of-DSC01254-scaled.jpg",
    "/api/media/file/Copy-of-DSC01219-scaled.jpg",
    "/api/media/file/Copy-of-DSC01177-scaled.jpg",
    "/api/media/file/Copy-of-DSC01154-scaled.jpg",
    "/api/media/file/Copy-of-DSC01129-scaled.jpg",
    "/api/media/file/Copy-of-DSC01108-scaled.jpg",
    "/api/media/file/Copy-of-DSC01086-scaled.jpg",
    "/api/media/file/Copy-of-DSC01064-scaled.jpg",
    "/api/media/file/Copy-of-DSC01028-copy-scaled.jpg",
    "/api/media/file/Copy-of-DSC01010-scaled.jpg",
    "/api/media/file/Copy-of-DSC00998-scaled.jpg",
    "/api/media/file/Copy-of-DSC00966-scaled.jpg",
    "/api/media/file/Copy-of-DSC00865-scaled.jpg",
    "/api/media/file/Copy-of-DSC00832-scaled.jpg",
    "/api/media/file/Copy-of-DSC00825-scaled.jpg",
    "/api/media/file/Copy-of-DSC00757-scaled.jpg",
    "/api/media/file/Copy-of-DSC00717-scaled.jpg",
    "/api/media/file/Copy-of-DSC00677-scaled.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(13400 + index, url, `Emaar Digi Home hero ${index + 1}`),
  );
  const listingImage = media(
    13500,
    "/api/media/file/Emaar-Digi-Homes.jpg",
    "Architectural rendering of the Emaar Digi Home residential towers in Gurugram",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 13600,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About Emaar Digihomes Gurugram" },
      { blockType: "paragraph", text: "Overview" },
      { blockType: "paragraph", lead: "Location", text: "Sector 62" },
      {
        blockType: "heading",
        level: "3",
        text: "Experience the Finest Lifestyle at Emaar Digihomes, Gurugram",
      },
      { blockType: "paragraph", text: "Serviced apartments" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "paragraph", text: "Lifestyle" },
      { blockType: "heading", level: "4", text: "Why stay" },
      { blockType: "paragraph", text: "Location benefits" },
      { blockType: "paragraph", text: "Hospitality" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 11 }, (_, index) =>
          amenity(13700 + index, `emaar-top-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 10 }, (_, index) =>
          amenity(13800 + index, `emaar-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(13900 + index, `emaar-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "EMAAR DIGI HOME – Gurugram",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 5 }, (_, index) => ({
          distance: `${index + 1} min`,
          name: `Nearby place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description:
        "Explore fully furnished 2 BHK serviced apartments at Emaar Digi Home in Sector 62, Gurugram, with housekeeping and Wi-Fi from Ahuja Residences.",
      image: listingImage,
      title: "Luxury 2 BHK Serviced Apartments Gurgaon | Ahuja Residences",
    },
    slug: "emaar-digi-home",
    sortOrder: 5,
    summary: "Emaar Digi Home summary",
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(result.property.heroImages[2].alt, "Emaar Digi Home hero 3");
  assert.equal(result.property.heroImages[7].alt, "Emaar Digi Home hero 8");
  assert.equal(listing.image, result.property.seo.image);
  assert.ok(!heroUrls.includes(listing.image));
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 11],
      ["Safety & Infrastructure", 10],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 10);
  assert.equal(
    result.property.detailBlocks[3].text,
    "Experience the Finest Lifestyle at Emaar Digihomes, Gurugram",
  );
  assert.ok(
    result.property.detailBlocks.every(({ text }) => !/DLF Park Place/i.test(text)),
  );
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [5],
  );
  assert.doesNotMatch(result.property.seo.description, /\bbook\b|best rates/i);
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Gurugram");
  assert.equal(listing.slug, "emaar-digi-home");
  assert.equal(listing.sortOrder, 5);
});

test("maps The Crest's five-image hero and visible enquiry content from Payload", () => {
  const heroUrls = [
    "/api/media/file/Banner.jpg",
    "/api/media/file/CrestTowers.jpeg",
    "/api/media/file/Picture2.jpg",
    "/api/media/file/Picture5.jpg",
    "/api/media/file/Picture6.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(11800 + index, url, `The Crest hero ${index + 1}`),
  );
  const listingImage = heroImages[0];
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 11900,
      name: "Chennai",
      slug: "chennai",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", text: "Community" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Location" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "heading", level: "4", text: "Why stay" },
      { blockType: "paragraph", text: "Connectivity" },
      { blockType: "paragraph", text: "Social infrastructure" },
      { blockType: "paragraph", text: "Daily living" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 13 }, (_, index) =>
          amenity(12000 + index, `crest-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 11 }, (_, index) =>
          amenity(12100 + index, `crest-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 7 }, (_, index) =>
          amenity(12200 + index, `crest-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "The Crest – Velachery, Chennai",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 6 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Nearby place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "The Crest",
    },
    slug: "the-crest-velachery-chennai",
    sortOrder: 24,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 13],
      ["Safety & Infrastructure", 11],
      ["Room Amenities", 7],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 10);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [6],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Chennai");
  assert.equal(listing.slug, "the-crest-velachery-chennai");
  assert.equal(listing.sortOrder, 24);
});

test("maps Hines Elevate's visible media, content, and enquiry contracts from Payload", () => {
  const heroUrls = [
    "/api/media/file/Elevate_Rendering_Exterior_Themed-landscape_hres.webp",
    "/api/media/file/elevate_rendering-ariel-view-2_hres.webp",
    "/api/media/file/Elevate_Rendering_Interior_V08_03-Pool-view_hres.webp",
    "/api/media/file/Elevate_Rendering_Interior_Livingroom_07_hres.webp",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(8200 + index, url, `Hines hero ${index + 1}`),
  );
  const listingImage = media(
    8300,
    "/api/media/file/Hines-Elevate-.webp",
    "Hines Elevate",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 8400,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "heading", level: "4", text: "Why stay" },
      { blockType: "paragraph", text: "Welcome" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 14 }, (_, index) =>
          amenity(8500 + index, `hines-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 10 }, (_, index) =>
          amenity(8600 + index, `hines-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(8700 + index, `hines-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "Hines Elevate – Gurugram",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 6 }, (_, index) => ({
          distance: `${index + 1} min`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "Hines Elevate",
    },
    slug: "hines-elevate",
    sortOrder: 6,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(listing.image, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 14],
      ["Safety & Infrastructure", 10],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 6);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [6],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.slug, "hines-elevate");
  assert.equal(listing.sortOrder, 6);
});

test("maps Ireo Grand Arch's visible media, content, and enquiry contracts from Payload", () => {
  const heroImage = media(
    7700,
    "/api/media/file/Ireo-Grand-Arc.jpg",
    "Exterior of the IREO Grand Arch residential towers in Gurugram",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 7800,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: [
      { blockType: "heading", level: "3", text: "About" },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", text: "Design" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Amenities" },
      { blockType: "paragraph", text: "Welcome" },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 23 }, (_, index) =>
          amenity(7900 + index, `ireo-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 10 }, (_, index) =>
          amenity(8000 + index, `ireo-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(8100 + index, `ireo-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages: [heroImage],
    listingImage: heroImage,
    listingTitle: "IREO GRAND ARCH – Gurugram",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 7 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: heroImage,
      title: "IREO Grand Arch",
    },
    slug: "ireo-grand-arch",
    sortOrder: 7,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 23],
      ["Safety & Infrastructure", 10],
      ["Room Amenities", 6],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 6);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [7],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.slug, "ireo-grand-arch");
  assert.equal(listing.sortOrder, 7);
});

test("maps DLF Primus's corrected visible content and enquiry contract from Payload", () => {
  const heroImage = media(
    12300,
    "/api/media/file/DLF-Primus.jpg",
    "DLF The Primus apartment towers and clubhouse in Gurgaon at dusk",
  );
  const finalParagraph =
    "Nearby shops fulfill daily needs, and the swimming pool is well-maintained. However, parking is limited to one car per household, and public transportation options are scarce.";
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 12400,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: [
      {
        blockType: "heading",
        level: "3",
        text: "About DLF The Primus, Gurgaon",
      },
      { blockType: "paragraph", text: "Introduction" },
      { blockType: "paragraph", text: "Towers" },
      { blockType: "paragraph", text: "Site" },
      { blockType: "heading", level: "3", text: "Experience" },
      { blockType: "paragraph", text: "Facilities" },
      { blockType: "paragraph", text: finalParagraph },
    ],
    faqs: [],
    featureGroups: [
      {
        amenities: Array.from({ length: 20 }, (_, index) =>
          amenity(12500 + index, `primus-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 11 }, (_, index) =>
          amenity(12600 + index, `primus-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 7 }, (_, index) =>
          amenity(12700 + index, `primus-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages: [heroImage],
    listingImage: heroImage,
    listingTitle: "DLF PRIMUS, GURGAON",
    mapEmbedUrl: "",
    nearbyGroups: [
      {
        heading: "What's nearby",
        places: Array.from({ length: 4 }, (_, index) => ({
          distance: `${index + 1} km`,
          name: `Place ${index + 1}`,
        })),
      },
    ],
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: heroImage,
      title: "DLF Primus",
    },
    slug: "dlf-primus-gurgaon",
    sortOrder: 9,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 20],
      ["Safety & Infrastructure", 11],
      ["Room Amenities", 7],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 7);
  assert.equal(result.property.detailBlocks[0].text, "About DLF The Primus, Gurgaon");
  assert.equal(result.property.detailBlocks.at(-1).text, finalParagraph);
  assert.doesNotMatch(result.property.detailBlocks.at(-1).text, /no gym/i);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [4],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.slug, "dlf-primus-gurgaon");
  assert.equal(listing.sortOrder, 9);
});

test("maps Kalhaar's six-image focal, map, and visible enquiry contracts from Payload", () => {
  const heroUrls = [
    "/api/media/file/kalhaar_blues_greens_12.jpg",
    "/api/media/file/kalhaar_blues_greens_10.jpg",
    "/api/media/file/kalhaar_blues_greens_7.jpg",
    "/api/media/file/kalhaar_blues_and_greens_5.jpg",
    "/api/media/file/kalhaar_blues_and_greens_4.jpg",
    "/api/media/file/kalhaar_blues_and_greens_3.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(12800 + index, url, `Kalhaar hero ${index + 1}`),
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 12900,
      name: "Ahmedabad",
      slug: "ahmedabad",
      updatedAt: now,
    },
    detailBlocks: Array.from({ length: 8 }, (_, index) =>
      index === 0 || index === 2 || index === 5
        ? { blockType: "heading", level: "3", text: `Heading ${index + 1}` }
        : { blockType: "paragraph", text: `Paragraph ${index + 1}` },
    ),
    faqs: [],
    featureGroups: [
      {
        amenities: [amenity(13000, "kalhaar-featured-club-house")],
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 6 }, (_, index) =>
          amenity(13100 + index, `kalhaar-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 5 }, (_, index) =>
          amenity(13200 + index, `kalhaar-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImageFocalPoints: [
      { x: 50, y: 50 },
      { x: 50, y: 50 },
      { x: 0, y: 50 },
      { x: 0, y: 50 },
      { x: 0, y: 50 },
      { x: 0, y: 50 },
    ],
    heroImages,
    listingImage: heroImages[0],
    listingTitle: "Kalhaar Blues & Greens – Ahmedabad",
    mapEmbedUrl: "https://maps.app.goo.gl/6E32H7MQPePkSWtc6",
    nearbyGroups: [3, 1, 2, 1].map((count, groupIndex) => ({
      heading: `Nearby ${groupIndex + 1}`,
      places: Array.from({ length: count }, (_, index) => ({
        distance: `${index + 1} km`,
        name: `Place ${groupIndex + 1}.${index + 1}`,
      })),
    })),
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: heroImages[0],
      title: "Kalhaar Blues & Greens",
    },
    slug: "kalhar-blues-greens-ahmedabad",
    sortOrder: 20,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.deepEqual(
    result.property.heroImages.map(({ focalX, focalY, url }) => ({
      focalX,
      focalY,
      url,
    })),
    heroUrls.map((url, index) => ({
      focalX: index < 2 ? 50 : 0,
      focalY: 50,
      url,
    })),
  );
  assert.equal(result.property.heroImages[0].url, listing.image);
  assert.equal(result.property.heroImages[0].url, result.property.seo.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Top Amenities", 1],
      ["Safety & Infrastructure", 6],
      ["Room Amenities", 5],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 8);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [3, 1, 2, 1],
  );
  assert.equal(
    result.property.mapEmbedUrl,
    "https://maps.app.goo.gl/6E32H7MQPePkSWtc6",
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.city, "Ahmedabad");
  assert.equal(listing.slug, "kalhar-blues-greens-ahmedabad");
  assert.equal(listing.sortOrder, 20);
});

test("maps The Vilas's corrected identity, live hero, and enquiry content from Payload", () => {
  const heroUrls = [
    "/api/media/file/7-1.jpg",
    "/api/media/file/1.jpg",
    "/api/media/file/2.jpg",
    "/api/media/file/4.jpg",
    "/api/media/file/8.jpg",
    "/api/media/file/9.jpg",
    "/api/media/file/14.jpg",
    "/api/media/file/10.jpg",
    "/api/media/file/11.jpg",
    "/api/media/file/17.jpg",
    "/api/media/file/16.jpg",
  ];
  const heroImages = heroUrls.map((url, index) =>
    media(13300 + index, url, `The Vilas hero ${index + 1}`),
  );
  const listingImage = media(
    13400,
    "/api/media/file/7-2.jpg",
    "Emaar MGF The Vilas, DLF Phase 2, Sector 25, Gurugram",
  );
  const document = property({
    booking: { mode: "enquiry" },
    city: {
      _status: "published",
      createdAt: now,
      id: 13500,
      name: "Gurugram",
      slug: "gurugram",
      updatedAt: now,
    },
    detailBlocks: Array.from({ length: 6 }, (_, index) =>
      index % 2 === 0
        ? { blockType: "heading", level: index === 4 ? "4" : "3", text: `Heading ${index + 1}` }
        : { blockType: "paragraph", text: `Paragraph ${index + 1}` },
    ),
    faqs: [],
    featureGroups: [
      {
        amenities: [amenity(13600, "property-intercom")],
        title: "Hotel Amenities",
      },
      {
        amenities: Array.from({ length: 9 }, (_, index) =>
          amenity(13700 + index, `vilas-featured-${index + 1}`),
        ),
        title: "Top Amenities",
      },
      {
        amenities: Array.from({ length: 12 }, (_, index) =>
          amenity(13800 + index, `vilas-safety-${index + 1}`),
        ),
        title: "Safety & Infrastructure",
      },
      {
        amenities: Array.from({ length: 7 }, (_, index) =>
          amenity(13900 + index, `vilas-room-${index + 1}`),
        ),
        title: "Room Amenities",
      },
    ],
    floorPlans: [],
    galleryImages: [],
    googleReviewsUrl: "",
    heroImages,
    listingImage,
    listingTitle: "Emaar MGF The Vilas, DLF Phase 2, Sector 25, Guru...",
    mapEmbedUrl: "",
    name: "Emaar MGF The Vilas, DLF Phase 2, Sector 25, Gurugram",
    nearbyGroups: [3, 5, 2].map((count, groupIndex) => ({
      heading: `Nearby ${groupIndex + 1}`,
      places: Array.from({ length: count }, (_, index) => ({
        distance: `${index + 1} km`,
        name: `Place ${groupIndex + 1}.${index + 1}`,
      })),
    })),
    propertyType: "service-apartment",
    relatedProperties: [],
    rooms: [],
    seo: {
      description: "SEO description",
      image: listingImage,
      title: "Emaar MGF The Vilas",
    },
    slug: "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
    sortOrder: 18,
    testimonials: [],
  });
  const result = mapCmsPropertyPageData(document);
  const listing = mapCmsPropertyListing(document);

  assert.equal(result.booking, null);
  assert.equal(result.property.actionMode, "enquiry");
  assert.equal(
    result.property.name,
    "Emaar MGF The Vilas, DLF Phase 2, Sector 25, Gurugram",
  );
  assert.deepEqual(
    result.property.heroImages.map(({ url }) => url),
    heroUrls,
  );
  assert.equal(listing.image, result.property.seo.image);
  assert.notEqual(result.property.heroImages[0].url, listing.image);
  assert.deepEqual(
    result.property.featureGroups.map(({ title, items }) => [title, items.length]),
    [
      ["Hotel Amenities", 1],
      ["Top Amenities", 9],
      ["Safety & Infrastructure", 12],
      ["Room Amenities", 7],
    ],
  );
  assert.equal(result.property.detailBlocks.length, 6);
  assert.deepEqual(
    result.property.surroundings.map(({ items }) => items.length),
    [3, 5, 2],
  );
  assert.deepEqual(result.property.galleryImages, []);
  assert.deepEqual(result.property.roomTypes, []);
  assert.deepEqual(result.property.floorPlans, []);
  assert.deepEqual(result.property.faqs, []);
  assert.deepEqual(result.property.testimonials, []);
  assert.deepEqual(result.property.relatedProperties, []);
  assert.equal(result.property.googleReviewsUrl, "");
  assert.equal(listing.slug, "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram");
  assert.equal(listing.sortOrder, 18);
});

const finalSnapshotProperties = [
  { detailCount: 9, floorPlanCount: 3, groupCounts: [10, 5], heroCount: 31, nearbyCount: 0, slug: "central-park", sortOrder: 2 },
  { detailCount: 10, faqCount: 5, floorPlanCount: 7, groupCounts: [1, 25, 13, 7], heroCount: 7, nearbyCount: 9, slug: "dlf-park-place", sortOrder: 3, testimonialCount: 12 },
  { detailCount: 10, faqCount: 5, floorPlanCount: 7, groupCounts: [16, 7], heroCount: 7, nearbyCount: 9, slug: "dlf-belaire-sector-54-gurugram", sortOrder: 4, testimonialCount: 12 },
  { detailCount: 11, floorPlanCount: 0, groupCounts: [17, 11, 7], heroCount: 12, listingSharesHero: true, nearbyCount: 7, slug: "m3m-golf-estate", sortOrder: 13 },
  { detailCount: 7, floorPlanCount: 0, groupCounts: [15, 12, 7], heroCount: 6, listingSharesHero: true, nearbyCount: 12, slug: "belgravia-central-park-ii", sortOrder: 15 },
];

for (const [contractIndex, contract] of finalSnapshotProperties.entries()) {
  test(`maps the final CMS contract for ${contract.slug}`, () => {
    const base = 20_000 + contractIndex * 1_000;
    const heroImages = Array.from({ length: contract.heroCount }, (_, index) =>
      media(base + index, `/api/media/file/${contract.slug}-hero-${index + 1}.webp`, `Hero ${index + 1}`),
    );
    const listingImage = contract.listingSharesHero
      ? heroImages[0]
      : media(base + 100, `/api/media/file/${contract.slug}-listing.webp`, "Listing");
    const faqCount = contract.faqCount ?? 0;
    const testimonialCount = contract.testimonialCount ?? 0;
    const document = property({
      booking: { mode: "enquiry" },
      detailBlocks: Array.from({ length: contract.detailCount }, (_, index) => ({
        blockType: "paragraph",
        text: `Detail ${index + 1}`,
      })),
      faqs: Array.from({ length: faqCount }, (_, index) => ({
        _status: "published",
        answer: `Answer ${index + 1}`,
        createdAt: now,
        id: base + 200 + index,
        key: `${contract.slug}-faq-${index + 1}`,
        question: `Question ${index + 1}`,
        updatedAt: now,
      })),
      featureGroups: contract.groupCounts.map((count, groupIndex) => ({
        amenities: Array.from({ length: count }, (_, index) =>
          amenity(base + 300 + groupIndex * 100 + index, `${contract.slug}-${groupIndex}-${index}`),
        ),
        title: `Group ${groupIndex + 1}`,
      })),
      floorPlans: Array.from({ length: contract.floorPlanCount }, (_, index) => ({
        description: `Plan ${index + 1}`,
        image: media(base + 700 + index, `/api/media/file/${contract.slug}-floor-${index + 1}.jpg`, `Floor ${index + 1}`),
        key: `${contract.slug}-plan-${index + 1}`,
        name: `Plan ${index + 1}`,
      })),
      galleryImages: [],
      googleReviewsUrl: "",
      heroImages,
      listingImage,
      mapEmbedUrl: "",
      name: contract.slug,
      nearbyGroups: contract.nearbyCount === 0
        ? []
        : [{
            heading: "Nearby",
            places: Array.from({ length: contract.nearbyCount }, (_, index) => ({
              distance: `${index + 1} km`,
              name: `Place ${index + 1}`,
            })),
          }],
      propertyType: "service-apartment",
      relatedProperties: [],
      rooms: [],
      seo: { description: "SEO description", image: listingImage, title: contract.slug },
      slug: contract.slug,
      sortOrder: contract.sortOrder,
      testimonials: Array.from({ length: testimonialCount }, (_, index) => ({
        _status: "published",
        author: `Guest ${index + 1}`,
        createdAt: now,
        id: base + 800 + index,
        key: `${contract.slug}-testimonial-${index + 1}`,
        quote: `Quote ${index + 1}`,
        rating: 5,
        updatedAt: now,
      })),
    });
    const result = mapCmsPropertyPageData(document);
    const listing = mapCmsPropertyListing(document);

    assert.equal(result.booking, null);
    assert.equal(result.property.actionMode, "enquiry");
    assert.equal(result.property.heroImages.length, contract.heroCount);
    assert.deepEqual(result.property.featureGroups.map(({ items }) => items.length), contract.groupCounts);
    assert.equal(result.property.detailBlocks.length, contract.detailCount);
    assert.equal(result.property.floorPlans.length, contract.floorPlanCount);
    assert.equal(result.property.faqs.length, faqCount);
    assert.equal(result.property.testimonials.length, testimonialCount);
    assert.deepEqual(
      result.property.surroundings.map(({ items }) => items.length),
      contract.nearbyCount === 0 ? [] : [contract.nearbyCount],
    );
    assert.deepEqual(result.property.galleryImages, []);
    assert.deepEqual(result.property.roomTypes, []);
    assert.deepEqual(result.property.relatedProperties, []);
    assert.equal(listing.image, result.property.seo.image);
    assert.equal(listing.image === result.property.heroImages[0].url, contract.listingSharesHero === true);
    assert.equal(listing.sortOrder, contract.sortOrder);
  });
}

test("rejects a relationship when the query depth did not populate it", () => {
  assert.throws(
    () => mapCmsPropertyPageData(property({ heroImages: [42] })),
    /Hero image 1 relationship was not populated/,
  );
});

test("maps and orders a CMS-owned listing without retaining its snapshot", () => {
  const cmsListing = mapCmsPropertyListing(
    property({
      homepageImage: media(5, "/api/media/file/home.webp", "Homepage"),
      listingAccessibleName: "Accessible pilot",
      listingImage: media(4, "/api/media/file/listing.webp", "Listing"),
      listingTitle: "Listing title",
      sortOrder: 1,
    }),
  );
  const result = mergePropertyListings(
    [
      {
        city: "Delhi",
        image: "snapshot-a.webp",
        slug: "snapshot-a",
        sortOrder: 0,
        title: "Snapshot A",
      },
      {
        city: "Delhi",
        image: "obsolete.webp",
        slug: "pilot-property",
        sortOrder: 1,
        title: "Obsolete snapshot",
      },
    ],
    [cmsListing],
    ["pilot-property"],
  );

  assert.deepEqual(result, [
    {
      city: "Delhi",
      image: "snapshot-a.webp",
      slug: "snapshot-a",
      title: "Snapshot A",
    },
    {
      accessibleName: "Accessible pilot",
      city: "Delhi",
      homepageImage: "/api/media/file/home.webp",
      image: "/api/media/file/listing.webp",
      slug: "pilot-property",
      title: "Listing title",
    },
  ]);
});

test("maps a localized CMS City through its stable slug", () => {
  const listing = mapCmsPropertyListing(
    property({
      city: {
        _status: "published",
        createdAt: now,
        id: 1,
        name: "デリー",
        slug: "delhi",
        updatedAt: now,
      },
    }),
  );

  assert.equal(listing.city, "Delhi");
});

test("omits an unpublished CMS-owned listing without restoring its snapshot", () => {
  const result = mergePropertyListings(
    [
      {
        city: "Delhi",
        image: "obsolete.webp",
        slug: "pilot-property",
        sortOrder: 0,
        title: "Obsolete snapshot",
      },
    ],
    [],
    ["pilot-property"],
  );

  assert.deepEqual(result, []);
});

test("keeps DLF, Mahindra and Central Park first after the snapshot bridge is empty", () => {
  const result = mergePropertyListings(
    [],
    [
      {
        city: "Gurugram",
        image: "dlf-crest.webp",
        slug: "dlf-crest-sector-54-gurgaon",
        sortOrder: 0,
        title: "DLF Crest",
      },
      {
        city: "Gurugram",
        image: "mahindra.webp",
        slug: "mahindra-luminare",
        sortOrder: 1,
        title: "Mahindra Luminare",
      },
      {
        city: "Gurugram",
        image: "central-park.webp",
        slug: "central-park",
        sortOrder: 2,
        title: "Central Park",
      },
    ],
    [
      "dlf-crest-sector-54-gurgaon",
      "mahindra-luminare",
      "central-park",
    ],
  );

  assert.deepEqual(
    result.map(({ slug }) => slug),
    [
      "dlf-crest-sector-54-gurgaon",
      "mahindra-luminare",
      "central-park",
    ],
  );
});

test("keeps the final CMS-owned service apartments ordered with an empty snapshot", () => {
  const result = mergePropertyListings(
    [],
    [
      {
        city: "Gurugram",
        image: "park-place.webp",
        slug: "dlf-park-place",
        sortOrder: 3,
        title: "Park Place",
      },
      {
        city: "Gurugram",
        image: "belaire.webp",
        slug: "dlf-belaire-sector-54-gurugram",
        sortOrder: 4,
        title: "The Belaire",
      },
      {
        city: "Gurugram",
        image: "dlf-primus.webp",
        slug: "dlf-primus-gurgaon",
        sortOrder: 9,
        title: "DLF Primus",
      },
      {
        city: "Gurugram",
        image: "the-room.webp",
        slug: "the-room-central-park-ii",
        sortOrder: 10,
        title: "The Room",
      },
      {
        city: "Gurugram",
        image: "la-lagune.webp",
        slug: "la-lagune-gurugram",
        sortOrder: 11,
        title: "La Lagune",
      },
      {
        city: "Mumbai",
        image: "castle-rock.webp",
        slug: "castle-rock-hiranandani-mumbai",
        sortOrder: 12,
        title: "Castle Rock",
      },
      {
        city: "Gurugram",
        image: "m3m.webp",
        slug: "m3m-golf-estate",
        sortOrder: 13,
        title: "M3M",
      },
      {
        city: "Chennai",
        image: "metrozone.webp",
        slug: "the-metrozone-by-ozone-group-chennai",
        sortOrder: 14,
        title: "Metrozone",
      },
      {
        city: "Gurugram",
        image: "belgravia.webp",
        slug: "belgravia-central-park-ii",
        sortOrder: 15,
        title: "Belgravia",
      },
    ],
    [
      "dlf-park-place",
      "dlf-belaire-sector-54-gurugram",
      "dlf-primus-gurgaon",
      "the-room-central-park-ii",
      "la-lagune-gurugram",
      "castle-rock-hiranandani-mumbai",
      "m3m-golf-estate",
      "the-metrozone-by-ozone-group-chennai",
      "belgravia-central-park-ii",
    ],
  );

  assert.deepEqual(
    result.map(({ slug }) => slug),
    [
      "dlf-park-place",
      "dlf-belaire-sector-54-gurugram",
      "dlf-primus-gurgaon",
      "the-room-central-park-ii",
      "la-lagune-gurugram",
      "castle-rock-hiranandani-mumbai",
      "m3m-golf-estate",
      "the-metrozone-by-ozone-group-chennai",
      "belgravia-central-park-ii",
    ],
  );
});

test("keeps CMS-owned Emaar, Hines, Ireo and Suncity ordered together", () => {
  const result = mergePropertyListings(
    [],
    [
      {
        city: "Gurugram",
        image: "emaar.webp",
        slug: "emaar-digi-home",
        sortOrder: 5,
        title: "Emaar",
      },
      {
        city: "Gurugram",
        image: "hines.webp",
        slug: "hines-elevate",
        sortOrder: 6,
        title: "Hines",
      },
      {
        city: "Gurugram",
        image: "ireo.webp",
        slug: "ireo-grand-arch",
        sortOrder: 7,
        title: "Ireo",
      },
      {
        city: "Gurugram",
        image: "suncity.webp",
        slug: "suncity-platinum-towers",
        sortOrder: 8,
        title: "Suncity",
      },
    ],
    [
      "emaar-digi-home",
      "hines-elevate",
      "ireo-grand-arch",
      "suncity-platinum-towers",
    ],
  );

  assert.deepEqual(
    result.map(({ slug }) => slug),
    [
      "emaar-digi-home",
      "hines-elevate",
      "ireo-grand-arch",
      "suncity-platinum-towers",
    ],
  );
});

test("keeps CMS-owned Defence Colony, Vasant Vihar and The Vilas ordered together", () => {
  const result = mergePropertyListings(
    [],
    [
      {
        city: "Delhi",
        image: "defence.webp",
        slug: "defence-colony-delhi",
        sortOrder: 16,
        title: "Defence Colony",
      },
      {
        city: "Delhi",
        image: "vasant.webp",
        slug: "vasant-vihar-delhi",
        sortOrder: 17,
        title: "Vasant Vihar",
      },
      {
        city: "Gurugram",
        image: "emaar.webp",
        slug: "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
        sortOrder: 18,
        title: "The Vilas",
      },
    ],
    [
      "defence-colony-delhi",
      "vasant-vihar-delhi",
      "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
    ],
  );

  assert.deepEqual(
    result.map(({ slug }) => slug),
    [
      "defence-colony-delhi",
      "vasant-vihar-delhi",
      "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
    ],
  );
});

test("keeps CMS-owned The Vilas through Gokuldham, Kalhaar, ONE49, Shanti, Anand and The Crest ordered together", () => {
  const result = mergePropertyListings(
    [],
    [
      {
        city: "Gurugram",
        image: "emaar.webp",
        slug: "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
        sortOrder: 18,
        title: "The Vilas",
      },
      {
        city: "Ahmedabad",
        image: "gokuldham.webp",
        slug: "78gokuldham-ahmedabad",
        sortOrder: 19,
        title: "78@Gokuldham",
      },
      {
        city: "Ahmedabad",
        image: "kalhaar.webp",
        slug: "kalhar-blues-greens-ahmedabad",
        sortOrder: 20,
        title: "Kalhaar",
      },
      {
        city: "Ahmedabad",
        image: "one49.webp",
        slug: "one49-ahmedabad",
        sortOrder: 21,
        title: "ONE49",
      },
      {
        city: "Delhi",
        image: "shanti.webp",
        slug: "shanti-niketan",
        sortOrder: 22,
        title: "Shanti Niketan",
      },
      {
        city: "Delhi",
        image: "anand.webp",
        slug: "anand-niketan",
        sortOrder: 23,
        title: "Anand Niketan",
      },
      {
        city: "Chennai",
        image: "crest.webp",
        slug: "the-crest-velachery-chennai",
        sortOrder: 24,
        title: "The Crest",
      },
    ],
    [
      "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
      "78gokuldham-ahmedabad",
      "kalhar-blues-greens-ahmedabad",
      "one49-ahmedabad",
      "shanti-niketan",
      "anand-niketan",
      "the-crest-velachery-chennai",
    ],
  );

  assert.deepEqual(
    result.map(({ slug }) => slug),
    [
      "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
      "78gokuldham-ahmedabad",
      "kalhar-blues-greens-ahmedabad",
      "one49-ahmedabad",
      "shanti-niketan",
      "anand-niketan",
      "the-crest-velachery-chennai",
    ],
  );
});

test("keeps AIR, KLJ, Parklane, City Centre, Sunder and Noida ordered after their snapshots are removed", () => {
  const result = mergePropertyListings(
    [],
    [
      {
        city: "Gurugram",
        image: "air.webp",
        slug: "air-by-ahuja-residences",
        sortOrder: 0,
        title: "AIR",
      },
      {
        city: "Gurugram",
        image: "klj.webp",
        slug: "ar-suites-klj-square",
        sortOrder: 1,
        title: "KLJ",
      },
      {
        city: "Gurugram",
        image: "parklane.webp",
        slug: "ahuja-residency-parklane",
        sortOrder: 2,
        title: "Parklane",
      },
      {
        city: "Gurugram",
        image: "city-centre.webp",
        slug: "ahuja-residency-city-centre",
        sortOrder: 3,
        title: "City Centre",
      },
      {
        city: "Delhi",
        homepageImage: "sunder-home.webp",
        image: "sunder-listing.webp",
        slug: "ahuja-residency-sunder-nagar",
        sortOrder: 4,
        title: "Sunder Nagar",
      },
      {
        city: "Noida",
        homepageImage: "noida-home.webp",
        image: "noida-listing.webp",
        slug: "ahuja-residency-noida",
        sortOrder: 5,
        title: "Noida",
      },
    ],
    [
      "air-by-ahuja-residences",
      "ar-suites-klj-square",
      "ahuja-residency-parklane",
      "ahuja-residency-city-centre",
      "ahuja-residency-sunder-nagar",
      "ahuja-residency-noida",
    ],
  );

  assert.deepEqual(
    result.map(({ slug }) => slug),
    [
      "air-by-ahuja-residences",
      "ar-suites-klj-square",
      "ahuja-residency-parklane",
      "ahuja-residency-city-centre",
      "ahuja-residency-sunder-nagar",
      "ahuja-residency-noida",
    ],
  );
  assert.equal(result[4].homepageImage, "sunder-home.webp");
  assert.equal(result[5].homepageImage, "noida-home.webp");
});

test("keeps SAGE through Sohna Road ordered after every Hotel snapshot is removed", () => {
  const result = mergePropertyListings(
    [],
    [
      {
        city: "Gurugram",
        image: "cyber-city-1.webp",
        slug: "ahuja-residency-cyber-city-1",
        sortOrder: 11,
        title: "Cyber City 1",
      },
      {
        city: "Delhi",
        image: "sage.webp",
        slug: "ahuja-residency-sage",
        sortOrder: 12,
        title: "SAGE",
      },
      {
        city: "Gurugram",
        image: "gcr.webp",
        slug: "ahuja-residences-gcr",
        sortOrder: 13,
        title: "GCR",
      },
      {
        city: "Gurugram",
        image: "hays.webp",
        slug: "hays-air-by-ahuja-residences",
        sortOrder: 14,
        title: "HAYs AIR",
      },
      {
        city: "Gurugram",
        image: "sohna-road.webp",
        slug: "ar-suites-sohna-road",
        sortOrder: 15,
        title: "Sohna Road",
      },
    ],
    [
      "ahuja-residency-sage",
      "ahuja-residences-gcr",
      "hays-air-by-ahuja-residences",
      "ahuja-residency-cyber-city-1",
      "ar-suites-sohna-road",
    ],
  );

  assert.deepEqual(
    result.map(({ slug }) => slug),
    [
      "ahuja-residency-cyber-city-1",
      "ahuja-residency-sage",
      "ahuja-residences-gcr",
      "hays-air-by-ahuja-residences",
      "ar-suites-sohna-road",
    ],
  );
});

test("keeps CMS Fontana Bay through Sohna Road after every Hotel snapshot is removed", () => {
  const result = mergePropertyListings(
    [],
    [
      {
        city: "Pune",
        homepageImage: "fontana-home.webp",
        image: "fontana-listing.webp",
        slug: "ar-suites-fontana-bay",
        sortOrder: 6,
        title: "Fontana Bay",
      },
      {
        city: "Pune",
        homepageImage: "jewels-home.webp",
        image: "jewels-listing.webp",
        slug: "ar-suites-jewels-royale",
        sortOrder: 7,
        title: "Jewels Royale",
      },
      {
        city: "Gurugram",
        image: "cybercity-2-listing.webp",
        slug: "ahuja-residency-cybercity-2",
        sortOrder: 8,
        title: "Cybercity 2",
      },
      {
        city: "Gurugram",
        image: "dlf-phase-2.webp",
        slug: "ahuja-residency-dlf-phase-2",
        sortOrder: 9,
        title: "DLF Phase 2",
      },
      {
        city: "Gurugram",
        image: "mayfield.webp",
        slug: "ahuja-residency-mayfield-garden",
        sortOrder: 10,
        title: "Mayfield Garden",
      },
      {
        city: "Gurugram",
        image: "cyber-city-1.webp",
        slug: "ahuja-residency-cyber-city-1",
        sortOrder: 11,
        title: "Cyber City 1",
      },
      {
        city: "Gurugram",
        image: "sohna.webp",
        slug: "ar-suites-sohna-road",
        sortOrder: 15,
        title: "Sohna Road",
      },
    ],
    [
      "ar-suites-fontana-bay",
      "ar-suites-jewels-royale",
      "ahuja-residency-cybercity-2",
      "ahuja-residency-dlf-phase-2",
      "ahuja-residency-mayfield-garden",
      "ahuja-residency-cyber-city-1",
      "ar-suites-sohna-road",
    ],
  );

  assert.deepEqual(
    result.map(({ slug }) => slug),
    [
      "ar-suites-fontana-bay",
      "ar-suites-jewels-royale",
      "ahuja-residency-cybercity-2",
      "ahuja-residency-dlf-phase-2",
      "ahuja-residency-mayfield-garden",
      "ahuja-residency-cyber-city-1",
      "ar-suites-sohna-road",
    ],
  );
  assert.equal(result[0].homepageImage, "fontana-home.webp");
});

test("resolves related cards from the canonical listing sources in editorial order", () => {
  const result = resolveRelatedPropertyListings(
    [
      { propertyType: "hotel", slug: "hotel-b" },
      { propertyType: "service-apartment", slug: "apartment-a" },
      { propertyType: "hotel", slug: "hotel-a" },
    ],
    new Map([
      [
        "hotel",
        [
          { city: "Delhi", image: "a.webp", slug: "hotel-a", title: "A" },
          { city: "Delhi", image: "b.webp", slug: "hotel-b", title: "B" },
        ],
      ],
      [
        "service-apartment",
        [
          {
            city: "Gurugram",
            image: "c.webp",
            slug: "apartment-a",
            title: "C",
          },
        ],
      ],
    ]),
  );

  assert.deepEqual(
    result.map(({ propertyType, slug }) => `${propertyType}:${slug}`),
    [
      "hotel:hotel-b",
      "service-apartment:apartment-a",
      "hotel:hotel-a",
    ],
  );
});

test("rejects duplicate or missing snapshot related property identities", () => {
  const listings = new Map([
    [
      "hotel",
      [{ city: "Delhi", image: "a.webp", slug: "hotel-a", title: "A" }],
    ],
  ]);

  assert.throws(
    () =>
      resolveRelatedPropertyListings(
        [
          { propertyType: "hotel", slug: "hotel-a" },
          { propertyType: "hotel", slug: "hotel-a" },
        ],
        listings,
      ),
    /duplicate identities: hotel:hotel-a/,
  );
  assert.throws(
    () =>
      resolveRelatedPropertyListings(
        [{ propertyType: "hotel", slug: "missing" }],
        listings,
      ),
    /Related property listing is missing: hotel:missing/,
  );
});

test("omits an unpublished CMS-owned related property without snapshot fallback", () => {
  const listings = new Map([
    [
      "hotel",
      [{ city: "Delhi", image: "a.webp", slug: "hotel-a", title: "A" }],
    ],
  ]);

  assert.deepEqual(
    resolveRelatedPropertyListings(
      [
        { propertyType: "hotel", slug: "hotel-a" },
        { propertyType: "hotel", slug: "ahuja-residences-gcr" },
      ],
      listings,
    ).map(({ slug }) => slug),
    ["hotel-a"],
  );
});

test("does not revalidate public pages for draft-only Property saves", () => {
  assert.deepEqual(
    getPropertyRevalidationPaths(
      property(),
      property({ slug: "previous-draft" }),
    ),
    [],
  );
});

test("revalidates both locales and shared pages for a published Property", () => {
  const paths = getPropertyRevalidationPaths(
    property({ _status: "published" }),
  );

  assert.ok(paths.includes("/en/hotels/pilot-property"));
  assert.ok(paths.includes("/ja/hotels/pilot-property"));
  assert.ok(paths.includes("/en/hotels"));
  assert.ok(paths.includes("/ja/hotels/gurugram"));
  assert.ok(paths.includes("/en/blogs/search-listing"));
  assert.ok(paths.includes("/ja"));
  assert.ok(paths.includes("/en/hotels/ahuja-residency-sage"));
  assert.ok(paths.includes("/ja/hotels/ahuja-residences-gcr"));
  assert.ok(
    paths.includes("/en/service-apartments/dlf-crest-sector-54-gurgaon"),
  );
  assert.equal(new Set(paths).size, paths.length);
});

test("revalidates the previous published paths when a Property is unpublished", () => {
  const published = property({
    _status: "published",
    slug: "published-route",
  });

  assert.deepEqual(
    getPropertyRevalidationPaths(property(), published),
    getPropertyRevalidationPaths(published),
  );
});

test("revalidates old and new paths after a published route change", () => {
  const paths = getPropertyRevalidationPaths(
    property({
      _status: "published",
      propertyType: "service-apartment",
      slug: "new-route",
    }),
    property({ _status: "published", slug: "old-route" }),
  );

  assert.equal(new Set(paths).size, paths.length);
  assert.ok(paths.includes("/en/service-apartments/new-route"));
  assert.ok(paths.includes("/ja/service-apartments/ahmedabad"));
  assert.ok(paths.includes("/en/hotels/old-route"));
  assert.ok(paths.includes("/ja/hotels/pune"));
  assert.ok(!paths.includes("/sitemap.xml"));
});

test("revalidates both property-detail route patterns", () => {
  assert.deepEqual(PROPERTY_DETAIL_REVALIDATION_PATTERNS, [
    "/(frontend)/[locale]/hotels/[slug]",
    "/(frontend)/[locale]/service-apartments/[slug]",
  ]);
});

test("scopes the listing cache to one hosted deployment", () => {
  assert.equal(
    getPropertyListingsCacheScope({
      VERCEL_DEPLOYMENT_ID: "dpl_current",
      VERCEL_URL: "preview.example.com",
    }),
    "dpl_current",
  );
  assert.equal(
    getPropertyListingsCacheScope({ VERCEL_URL: "preview.example.com" }),
    "preview.example.com",
  );
  assert.equal(getPropertyListingsCacheScope({}), "local");
});

test("blocks identity changes only for code-owned Properties", () => {
  const current = {
    propertyType: "hotel",
    slug: "owned-property",
  };
  const owned = [current];

  assert.equal(
    changesCmsOwnedPropertyIdentity(current, { slug: "new-slug" }, owned),
    true,
  );
  assert.equal(
    changesCmsOwnedPropertyIdentity(
      current,
      { propertyType: "service-apartment" },
      owned,
    ),
    true,
  );
  assert.equal(
    changesCmsOwnedPropertyIdentity(current, { slug: current.slug }, owned),
    false,
  );
  assert.equal(
    changesCmsOwnedPropertyIdentity(current, { slug: "new-slug" }, []),
    false,
  );
});

test("removes only unpublished CMS-owned Properties from the sitemap", () => {
  const owned = [
    { propertyType: "hotel", slug: "published-hotel" },
    { propertyType: "service-apartment", slug: "unpublished-apartment" },
  ];

  assert.deepEqual(
    getUnpublishedCmsPropertyPaths(
      [{ propertyType: "hotel", slug: "published-hotel" }],
      owned,
    ),
    ["/service-apartments/unpublished-apartment/"],
  );
  assert.deepEqual(
    getUnpublishedCmsPropertyPaths(
      [{ propertyType: "service-apartment", slug: "published-hotel" }],
      owned,
    ),
    [
      "/hotels/published-hotel/",
      "/service-apartments/unpublished-apartment/",
    ],
  );
  assert.deepEqual(getUnpublishedCmsPropertyPaths([], []), []);
});

const ownedPropertyFixtures = [
  { propertyType: "hotel", slug: "owned-hotel" },
  { propertyType: "service-apartment", slug: "owned-apartment" },
  { propertyType: "hotel", slug: "owned-hotel" },
];

test("skips dependency refresh when no Property has moved to the CMS", () => {
  assert.deepEqual(getOwnedPropertyRevalidationPaths([]), []);
  assert.deepEqual(
    getVersionedDependencyRevalidationPaths(
      { _status: "published" },
      undefined,
      [],
    ),
    [],
  );
});

test("refreshes versioned dependencies only across a published lifecycle", () => {
  assert.deepEqual(
    getVersionedDependencyRevalidationPaths(
      { _status: "draft" },
      { _status: "draft" },
      ownedPropertyFixtures,
    ),
    [],
  );

  for (const [document, previousDocument] of [
    [{ _status: "published" }, { _status: "draft" }],
    [{ _status: "draft" }, { _status: "published" }],
    [{ _status: "published" }, { _status: "published" }],
    [{ _status: "published" }, undefined],
  ]) {
    assert.deepEqual(
      getVersionedDependencyRevalidationPaths(
        document,
        previousDocument,
        ownedPropertyFixtures,
      ),
      getOwnedPropertyRevalidationPaths(ownedPropertyFixtures),
    );
  }

  assert.deepEqual(
    getVersionedDependencyRevalidationPaths(
      { _status: "draft" },
      undefined,
      ownedPropertyFixtures,
    ),
    [],
  );
});

test("deduplicates all CMS-owned Property paths for Media changes", () => {
  const paths = getOwnedPropertyRevalidationPaths(ownedPropertyFixtures);

  assert.equal(paths.length, 30);
  assert.equal(new Set(paths).size, paths.length);
  assert.deepEqual(paths, [
    "/en/hotels/owned-hotel",
    "/en/hotels",
    "/en/hotels/delhi",
    "/en/hotels/gurugram",
    "/en/hotels/noida",
    "/en/hotels/pune",
    "/en/blogs/search-listing",
    "/en",
    "/ja/hotels/owned-hotel",
    "/ja/hotels",
    "/ja/hotels/delhi",
    "/ja/hotels/gurugram",
    "/ja/hotels/noida",
    "/ja/hotels/pune",
    "/ja/blogs/search-listing",
    "/ja",
    "/en/service-apartments/owned-apartment",
    "/en/service-apartments",
    "/en/service-apartments/ahmedabad",
    "/en/service-apartments/chennai",
    "/en/service-apartments/delhi",
    "/en/service-apartments/gurugram",
    "/en/service-apartments/mumbai",
    "/ja/service-apartments/owned-apartment",
    "/ja/service-apartments",
    "/ja/service-apartments/ahmedabad",
    "/ja/service-apartments/chennai",
    "/ja/service-apartments/delhi",
    "/ja/service-apartments/gurugram",
    "/ja/service-apartments/mumbai",
  ]);
});
