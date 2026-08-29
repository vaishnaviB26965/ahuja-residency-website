import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { localizeProperty } from "../src/app/(frontend)/[locale]/_data/localizeProperty.ts";
import { propertyHomepageImages } from "../src/app/(frontend)/[locale]/_data/propertyHomepageImages.ts";
import { hotels } from "../src/app/(frontend)/[locale]/hotels/data.ts";
import { serviceApartments } from "../src/app/(frontend)/[locale]/service-apartments/data.ts";
import { cmsOwnedProperties } from "../src/cms/property-ownership.ts";

const facts = {
  actionMode: "booking",
  contentShape: {
    detailBlocks: [
      { level: 3, type: "heading" },
      { hasLead: true, type: "paragraph" },
      { itemHasLead: [true, false], ordered: false, type: "list" },
    ],
    faqCount: 1,
    surroundingsItemCounts: [1],
  },
  featureGroupItemIcons: [["feature.svg"]],
  floorPlanImages: ["floor-plan.jpg"],
  galleryImageUrls: ["gallery.jpg"],
  googleReviewsUrl: "https://example.com/reviews",
  heroImageFocalPoints: [{ x: 0, y: 50 }],
  heroImageUrls: ["hero.jpg"],
  mapEmbedUrl: "https://example.com/map",
  propertyType: "hotel",
  roomTypes: [{ featureCount: 1, imageUrls: ["room.jpg"] }],
  seoImage: "seo.jpg",
  slug: "example-property",
  sourceName: "Example source",
  sourceUrl: "https://example.com/source",
  testimonials: [{ author: "Guest", rating: 5 }],
};

const content = {
  city: "Localized city",
  detailBlocks: [
    { level: 3, text: "Localized heading", type: "heading" },
    {
      lead: "Localized lead",
      text: "Localized paragraph",
      type: "paragraph",
    },
    {
      items: [
        { lead: "Localized item lead", text: "Localized item" },
        { text: "Localized second item" },
      ],
      ordered: false,
      type: "list",
    },
  ],
  faqs: [{ answer: "Localized answer", question: "Localized question" }],
  featureGroups: [
    { itemLabels: ["Localized feature"], title: "Localized group" },
  ],
  floorPlans: [
    { description: "Localized floor plan", name: "Localized plan" },
  ],
  galleryImageAlts: ["Localized gallery alt"],
  heroImageAlts: ["Localized hero alt"],
  name: "Localized property",
  roomTypes: [
    {
      description: "Localized room description",
      features: ["Localized room feature"],
      imageAlts: ["Localized room alt"],
      name: "Localized room",
    },
  ],
  seo: {
    description: "Localized SEO description",
    title: "Localized SEO title",
  },
  slug: "example-property",
  summary: "Localized summary",
  surroundings: [
    {
      heading: "Localized surroundings",
      items: [{ distance: "1 km", name: "Localized place" }],
    },
  ],
  testimonialQuotes: ["Localized quote"],
};

test("assembles localized text and shared property facts", () => {
  assert.deepEqual(localizeProperty(facts, content), {
    actionMode: "booking",
    city: "Localized city",
    detailBlocks: content.detailBlocks,
    faqs: content.faqs,
    featureGroups: [
      {
        items: [{ icon: "feature.svg", label: "Localized feature" }],
        title: "Localized group",
      },
    ],
    floorPlans: [
      {
        description: "Localized floor plan",
        image: "floor-plan.jpg",
        name: "Localized plan",
      },
    ],
    galleryImages: [
      { alt: "Localized gallery alt", url: "gallery.jpg" },
    ],
    googleReviewsUrl: "https://example.com/reviews",
    heroImages: [
      {
        alt: "Localized hero alt",
        focalX: 0,
        focalY: 50,
        url: "hero.jpg",
      },
    ],
    mapEmbedUrl: "https://example.com/map",
    name: "Localized property",
    propertyType: "hotel",
    relatedProperties: [],
    roomTypes: [
      {
        description: "Localized room description",
        features: ["Localized room feature"],
        images: [{ alt: "Localized room alt", url: "room.jpg" }],
        name: "Localized room",
      },
    ],
    seo: {
      description: "Localized SEO description",
      image: "seo.jpg",
      title: "Localized SEO title",
    },
    slug: "example-property",
    sourceName: "Example source",
    sourceUrl: "https://example.com/source",
    summary: "Localized summary",
    surroundings: content.surroundings,
    testimonials: [{ author: "Guest", quote: "Localized quote", rating: 5 }],
  });
});

const invalidCases = [
  [
    "a changed slug",
    ({ content: changed }) => {
      changed.slug = "other-property";
    },
    /Property content mismatch/,
  ],
  [
    "a changed detail-block count",
    ({ content: changed }) => changed.detailBlocks.pop(),
    /detail blocks must contain 3 localized items, not 2/,
  ],
  [
    "a changed detail-block type",
    ({ content: changed }) => {
      changed.detailBlocks[0] = { text: "Changed", type: "paragraph" };
    },
    /detail block 1 must remain heading/,
  ],
  [
    "a changed heading level",
    ({ content: changed }) => {
      changed.detailBlocks[0].level = 4;
    },
    /detail heading 1 must remain level 3/,
  ],
  [
    "a changed paragraph lead shape",
    ({ content: changed }) => {
      delete changed.detailBlocks[1].lead;
    },
    /detail block 2 must preserve its lead text shape/,
  ],
  [
    "changed list ordering",
    ({ content: changed }) => {
      changed.detailBlocks[2].ordered = true;
    },
    /detail list 3 must preserve its ordering/,
  ],
  [
    "a changed list-item count",
    ({ content: changed }) => changed.detailBlocks[2].items.pop(),
    /detail list 3 items must contain 2 localized items, not 1/,
  ],
  [
    "a changed list-item lead shape",
    ({ content: changed }) => {
      delete changed.detailBlocks[2].items[0].lead;
    },
    /detail block 3 item 1 must preserve its lead text shape/,
  ],
  [
    "a changed FAQ count",
    ({ content: changed }) => changed.faqs.pop(),
    /faqs must contain 1 localized items, not 0/,
  ],
  [
    "a changed feature-group count",
    ({ content: changed }) => changed.featureGroups.pop(),
    /feature groups must contain 1 localized items, not 0/,
  ],
  [
    "a changed feature-item count",
    ({ content: changed }) => changed.featureGroups[0].itemLabels.pop(),
    /feature group 1 items must contain 1 localized items, not 0/,
  ],
  [
    "a changed floor-plan count",
    ({ content: changed }) => changed.floorPlans.pop(),
    /floor plans must contain 1 localized items, not 0/,
  ],
  [
    "a changed hero-image count",
    ({ content: changed }) => changed.heroImageAlts.pop(),
    /hero images must contain 1 localized items, not 0/,
  ],
  [
    "a changed room count",
    ({ content: changed }) => changed.roomTypes.pop(),
    /room types must contain 1 localized items, not 0/,
  ],
  [
    "a changed room-feature count",
    ({ content: changed }) => changed.roomTypes[0].features.pop(),
    /room type 1 features must contain 1 localized items, not 0/,
  ],
  [
    "a changed room-image count",
    ({ content: changed }) => changed.roomTypes[0].imageAlts.pop(),
    /room type 1 images must contain 1 localized items, not 0/,
  ],
  [
    "a changed surroundings-group count",
    ({ content: changed }) => changed.surroundings.pop(),
    /surroundings must contain 1 localized items, not 0/,
  ],
  [
    "a changed surroundings-item count",
    ({ content: changed }) => changed.surroundings[0].items.pop(),
    /surroundings group 1 items must contain 1 localized items, not 0/,
  ],
  [
    "a changed testimonial count",
    ({ content: changed }) => changed.testimonialQuotes.pop(),
    /testimonials must contain 1 localized items, not 0/,
  ],
];

for (const [name, mutate, expectedError] of invalidCases) {
  test(`rejects ${name}`, () => {
    const changed = {
      content: structuredClone(content),
      facts: structuredClone(facts),
    };
    mutate(changed);

    assert.throws(
      () => localizeProperty(changed.facts, changed.content),
      expectedError,
    );
  });
}

function readJson(url) {
  return JSON.parse(readFileSync(url, "utf8"));
}

test("serves the publication-aware sitemap at request time", () => {
  const source = readFileSync(
    new URL("../src/app/sitemap.ts", import.meta.url),
    "utf8",
  );

  assert.match(source, /export const dynamic = "force-dynamic";/);
});

test("keeps snapshot and CMS-owned Property identities complete and disjoint", () => {
  const snapshot = readJson(
    new URL(
      "../src/app/(frontend)/[locale]/_data/property-content.generated.json",
      import.meta.url,
    ),
  );
  const localized = {
    en: readJson(
      new URL("../src/content/property-details/en.json", import.meta.url),
    ),
    ja: readJson(
      new URL("../src/content/property-details/ja.json", import.meta.url),
    ),
  };
  const factSlugs = snapshot.properties.map((property) => property.slug);
  const ownedSlugs = cmsOwnedProperties.map((property) => property.slug);
  const allSlugs = [...factSlugs, ...ownedSlugs];

  assert.equal(factSlugs.length, 0);
  assert.equal(new Set(factSlugs).size, factSlugs.length);
  assert.equal(cmsOwnedProperties.length, 41);
  assert.deepEqual(cmsOwnedProperties, [
    {
      propertyType: "hotel",
      slug: "ahuja-residency-sunder-nagar",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residency-noida",
    },
    {
      propertyType: "hotel",
      slug: "air-by-ahuja-residences",
    },
    {
      propertyType: "hotel",
      slug: "ar-suites-klj-square",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residency-sage",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residences-gcr",
    },
    {
      propertyType: "hotel",
      slug: "hays-air-by-ahuja-residences",
    },
    {
      propertyType: "hotel",
      slug: "ar-suites-fontana-bay",
    },
    {
      propertyType: "hotel",
      slug: "ar-suites-jewels-royale",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residency-parklane",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residency-city-centre",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residency-cybercity-2",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residency-dlf-phase-2",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residency-mayfield-garden",
    },
    {
      propertyType: "hotel",
      slug: "ahuja-residency-cyber-city-1",
    },
    {
      propertyType: "hotel",
      slug: "ar-suites-sohna-road",
    },
    {
      propertyType: "service-apartment",
      slug: "dlf-crest-sector-54-gurgaon",
    },
    {
      propertyType: "service-apartment",
      slug: "mahindra-luminare",
    },
    {
      propertyType: "service-apartment",
      slug: "the-room-central-park-ii",
    },
    {
      propertyType: "service-apartment",
      slug: "la-lagune-gurugram",
    },
    {
      propertyType: "service-apartment",
      slug: "castle-rock-hiranandani-mumbai",
    },
    {
      propertyType: "service-apartment",
      slug: "the-metrozone-by-ozone-group-chennai",
    },
    {
      propertyType: "service-apartment",
      slug: "ireo-grand-arch",
    },
    {
      propertyType: "service-apartment",
      slug: "hines-elevate",
    },
    {
      propertyType: "service-apartment",
      slug: "suncity-platinum-towers",
    },
    {
      propertyType: "service-apartment",
      slug: "defence-colony-delhi",
    },
    {
      propertyType: "service-apartment",
      slug: "vasant-vihar-delhi",
    },
    {
      propertyType: "service-apartment",
      slug: "78gokuldham-ahmedabad",
    },
    {
      propertyType: "service-apartment",
      slug: "one49-ahmedabad",
    },
    {
      propertyType: "service-apartment",
      slug: "shanti-niketan",
    },
    {
      propertyType: "service-apartment",
      slug: "anand-niketan",
    },
    {
      propertyType: "service-apartment",
      slug: "emaar-digi-home",
    },
    {
      propertyType: "service-apartment",
      slug: "the-crest-velachery-chennai",
    },
    {
      propertyType: "service-apartment",
      slug: "dlf-primus-gurgaon",
    },
    {
      propertyType: "service-apartment",
      slug: "kalhar-blues-greens-ahmedabad",
    },
    {
      propertyType: "service-apartment",
      slug: "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
    },
    {
      propertyType: "service-apartment",
      slug: "central-park",
    },
    {
      propertyType: "service-apartment",
      slug: "dlf-park-place",
    },
    {
      propertyType: "service-apartment",
      slug: "dlf-belaire-sector-54-gurugram",
    },
    {
      propertyType: "service-apartment",
      slug: "m3m-golf-estate",
    },
    {
      propertyType: "service-apartment",
      slug: "belgravia-central-park-ii",
    },
  ]);
  assert.equal(allSlugs.length, 41);
  assert.equal(new Set(allSlugs).size, allSlugs.length);
  assert.equal(
    snapshot.properties.filter(({ propertyType }) => propertyType === "hotel")
      .length,
    0,
  );
  assert.equal(
    snapshot.properties.filter(
      ({ propertyType }) => propertyType === "service-apartment",
    ).length,
    0,
  );
  assert.equal(serviceApartments.length, 0);
  assert.equal(hotels.length, 0);
  assert.deepEqual(hotels.map(({ sortOrder }) => sortOrder), []);
  assert.ok(!hotels.some(({ slug }) => ownedSlugs.includes(slug)));
  assert.ok(!serviceApartments.some(({ slug }) => ownedSlugs.includes(slug)));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "ahuja-residency-sunder-nagar"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "ahuja-residency-noida"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "ar-suites-fontana-bay"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "ar-suites-jewels-royale"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "ahuja-residency-cybercity-2"));
  assert.ok(
    !Object.hasOwn(propertyHomepageImages, "ahuja-residency-mayfield-garden"),
  );
  assert.ok(
    !Object.hasOwn(propertyHomepageImages, "ahuja-residency-cyber-city-1"),
  );
  assert.ok(!Object.hasOwn(propertyHomepageImages, "ar-suites-sohna-road"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "mahindra-luminare"));
  assert.ok(
    !Object.hasOwn(propertyHomepageImages, "the-room-central-park-ii"),
  );
  assert.ok(!Object.hasOwn(propertyHomepageImages, "la-lagune-gurugram"));
  assert.ok(
    !Object.hasOwn(
      propertyHomepageImages,
      "castle-rock-hiranandani-mumbai",
    ),
  );
  assert.ok(
    !Object.hasOwn(
      propertyHomepageImages,
      "the-metrozone-by-ozone-group-chennai",
    ),
  );
  assert.ok(!Object.hasOwn(propertyHomepageImages, "ireo-grand-arch"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "hines-elevate"));
  assert.ok(
    !Object.hasOwn(propertyHomepageImages, "suncity-platinum-towers"),
  );
  assert.ok(!Object.hasOwn(propertyHomepageImages, "defence-colony-delhi"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "vasant-vihar-delhi"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "78gokuldham-ahmedabad"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "one49-ahmedabad"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "shanti-niketan"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "anand-niketan"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "emaar-digi-home"));
  assert.ok(!Object.hasOwn(propertyHomepageImages, "dlf-primus-gurgaon"));
  assert.ok(
    !Object.hasOwn(propertyHomepageImages, "kalhar-blues-greens-ahmedabad"),
  );
  assert.ok(
    !Object.hasOwn(
      propertyHomepageImages,
      "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
    ),
  );
  for (const slug of [
    "central-park",
    "dlf-park-place",
    "dlf-belaire-sector-54-gurugram",
    "m3m-golf-estate",
    "belgravia-central-park-ii",
  ]) {
    assert.ok(!Object.hasOwn(propertyHomepageImages, slug));
  }

  for (const [locale, properties] of Object.entries(localized)) {
    assert.deepEqual(
      properties.map((property) => property.slug).sort(),
      [...factSlugs].sort(),
      `${locale} property slugs must match the facts snapshot`,
    );
    assert.ok(!properties.some(({ slug }) => ownedSlugs.includes(slug)));

    const contentBySlug = new Map(
      properties.map((property) => [property.slug, property]),
    );
    for (const property of snapshot.properties) {
      assert.doesNotThrow(() =>
        localizeProperty(property, contentBySlug.get(property.slug)),
      );
    }
  }

  for (const locale of ["en", "ja"]) {
    const listings = readJson(
      new URL(`../src/content/property-listings/${locale}.json`, import.meta.url),
    );
    assert.deepEqual(Object.keys(listings.serviceApartments.listings), []);
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "dlf-crest-sector-54-gurgaon",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "mahindra-luminare",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "the-room-central-park-ii",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "la-lagune-gurugram",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "castle-rock-hiranandani-mumbai",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "the-metrozone-by-ozone-group-chennai",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "ireo-grand-arch",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "hines-elevate",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "suncity-platinum-towers",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "defence-colony-delhi",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "vasant-vihar-delhi",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "78gokuldham-ahmedabad",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "one49-ahmedabad",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "shanti-niketan",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "anand-niketan",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "emaar-digi-home",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "dlf-primus-gurgaon",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "kalhar-blues-greens-ahmedabad",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.serviceApartments.listings,
        "emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.hotels.listings,
        "ahuja-residency-sunder-nagar",
      ),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ahuja-residency-noida"),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "air-by-ahuja-residences"),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ar-suites-klj-square"),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ahuja-residency-sage"),
    );
    assert.ok(!Object.hasOwn(listings.hotels.listings, "ahuja-residences-gcr"));
    assert.ok(
      !Object.hasOwn(
        listings.hotels.listings,
        "hays-air-by-ahuja-residences",
      ),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ar-suites-fontana-bay"),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ar-suites-jewels-royale"),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ahuja-residency-parklane"),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ahuja-residency-city-centre"),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ahuja-residency-cybercity-2"),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ahuja-residency-dlf-phase-2"),
    );
    assert.ok(
      !Object.hasOwn(
        listings.hotels.listings,
        "ahuja-residency-mayfield-garden",
      ),
    );
    assert.ok(
      !Object.hasOwn(
        listings.hotels.listings,
        "ahuja-residency-cyber-city-1",
      ),
    );
    assert.ok(
      !Object.hasOwn(listings.hotels.listings, "ar-suites-sohna-road"),
    );
  }
});
