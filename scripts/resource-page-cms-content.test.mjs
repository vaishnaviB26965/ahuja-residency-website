import assert from "node:assert/strict";
import test from "node:test";

import { mapCmsResourcePage } from "../src/cms/resource-page-data.ts";
import {
  getAllResourcePageRevalidationPaths,
  getResourcePageRevalidationPaths,
} from "../src/cms/resource-page-revalidation.ts";
import {
  changesResourcePageIdentity,
  getResourcePagePath,
  getUnpublishedResourcePagePaths,
} from "../src/cms/resource-page-routes.ts";
import { mapCmsContactCta } from "../src/cms/site-settings-data.ts";
import { protectResourcePageIdentity } from "../src/collections/hooks/protectResourcePageIdentity.ts";

const now = "2026-08-30T00:00:00.000Z";

function media(id, alt = `Image ${id}`) {
  return {
    alt,
    createdAt: now,
    decorative: false,
    id,
    updatedAt: now,
    url: `/api/media/file/image-${id}.jpg`,
  };
}

function faq(id) {
  return {
    _status: "published",
    answer: `Answer ${id}`,
    createdAt: now,
    id,
    key: `faq-${id}`,
    question: `Question ${id}`,
    updatedAt: now,
  };
}

function testimonial(id) {
  return {
    _status: "published",
    author: `Author ${id}`,
    createdAt: now,
    id,
    key: `testimonial-${id}`,
    location: id === 2 ? null : `Location ${id}`,
    quote: `Quote ${id}`,
    updatedAt: now,
  };
}

function page(overrides = {}) {
  return {
    _status: "draft",
    createdAt: now,
    heroImage: media(1),
    id: 1,
    pageKey: "our-gallery",
    seo: { description: "SEO description", title: "SEO title" },
    title: "Page title",
    updatedAt: now,
    ...overrides,
  };
}

test("maps the ordered Gallery page media contract", () => {
  const result = mapCmsResourcePage(
    page({
      galleryGroups: [
        { images: [media(2), media(3)], key: "hotels", title: "Hotels" },
        { images: [media(4)], key: "apartments", title: "Apartments" },
      ],
    }),
  );

  assert.equal(result.pageKey, "our-gallery");
  assert.deepEqual(
    result.galleryGroups.map(({ key, images }) => [
      key,
      images.map(({ url }) => url),
    ]),
    [
      ["hotels", ["/api/media/file/image-2.jpg", "/api/media/file/image-3.jpg"]],
      ["apartments", ["/api/media/file/image-4.jpg"]],
    ],
  );
});

test("maps the FAQ page through populated reusable records", () => {
  const result = mapCmsResourcePage(
    page({
      faqGroups: [
        {
          items: [faq(1), faq(2)],
          key: "hotel-suites",
          openFirst: true,
          title: "Hotels",
        },
      ],
      pageKey: "faqs",
    }),
  );

  assert.equal(result.pageKey, "faqs");
  assert.deepEqual(result.faqGroups[0], {
    items: [
      { answer: "Answer 1", question: "Question 1" },
      { answer: "Answer 2", question: "Question 2" },
    ],
    key: "hotel-suites",
    openFirst: true,
    title: "Hotels",
  });
  assert.throws(
    () =>
      mapCmsResourcePage(
        page({
          faqGroups: [
            { items: [1], key: "hotel-suites", title: "Hotels" },
          ],
          pageKey: "faqs",
        }),
      ),
    /relationship was not populated/,
  );
});

test("maps the Testimonial page and omits an absent location", () => {
  const result = mapCmsResourcePage(
    page({
      introduction: { overline: "Our testimonials", title: "Guest stories" },
      pageKey: "testimonials",
      sideImage: media(2),
      testimonialItems: [testimonial(1), testimonial(2)],
    }),
  );

  assert.equal(result.pageKey, "testimonials");
  assert.deepEqual(
    result.testimonials.map(({ author, location }) => ({ author, location })),
    [
      { author: "Author 1", location: "Location 1" },
      { author: "Author 2", location: "" },
    ],
  );
});

test("maps the shared contact block from Site Settings", () => {
  const result = mapCmsContactCta({
    contactCta: {
      backgroundImage: media(1, ""),
      contactLabel: "Contact us",
      description: "Description",
      expertLabel: "Talk to an expert",
      image: media(2),
      overline: "Contact",
      phoneDisplay: "+91 8899770770",
      phoneNumber: "+918899770770",
      title: "Plan your stay",
    },
    createdAt: now,
    defaultDescription: "Default description",
    defaultTitle: "Default title",
    displayName: "Ahuja Residences",
    id: 1,
    legalName: "Ahuja Residences Private Limited",
    updatedAt: now,
  });

  assert.equal(result.backgroundImage.url, "/api/media/file/image-1.jpg");
  assert.equal(result.image.alt, "Image 2");
  assert.equal(result.phoneNumber, "+918899770770");
});

test("protects the three fixed Resource page identities", () => {
  const current = { pageKey: "faqs" };
  assert.equal(changesResourcePageIdentity(current, {}), false);
  assert.equal(
    changesResourcePageIdentity(current, { pageKey: "testimonials" }),
    true,
  );
  assert.equal(getResourcePagePath("our-gallery"), "/our-gallery/");
  assert.throws(
    () =>
      protectResourcePageIdentity({
        data: { pageKey: "testimonials" },
        operation: "update",
        originalDoc: current,
      }),
    /approved URL migration/,
  );
});

test("revalidates exact Resource consumers only when published", () => {
  assert.deepEqual(getResourcePageRevalidationPaths(page()), []);
  const paths = getResourcePageRevalidationPaths(
    page({ _status: "published", pageKey: "faqs" }),
  );
  assert.deepEqual(paths.sort(), ["/en", "/en/faqs", "/ja", "/ja/faqs"]);

  const allPaths = getAllResourcePageRevalidationPaths();
  assert.ok(allPaths.includes("/en/our-gallery"));
  assert.ok(allPaths.includes("/ja/testimonials"));
  assert.ok(!allPaths.some((path) => path.includes("sitemap.xml")));
  assert.equal(new Set(allPaths).size, allPaths.length);
});

test("removes only unpublished Resource pages from the sitemap", () => {
  assert.deepEqual(
    getUnpublishedResourcePagePaths(
      [
        { path: "/faqs/" },
        { path: "/our-gallery/" },
        { path: "/testimonials/" },
        { path: "/contact-us/" },
      ],
      [{ pageKey: "faqs" }, { pageKey: "testimonials" }],
    ),
    ["/our-gallery/"],
  );
});

test("new Help selections remain separate from current reusable FAQs", () => {
  const group = { key: "hotel-suites", title: "Hotels", openFirst: false, items: [faq(1)] };
  const result = mapCmsResourcePage(page({ pageKey: "faqs", faqGroups: [group], redesignFaqGroups: [{ ...group, items: [faq(2), faq(3)] }] }));
  assert.deepEqual(result.faqGroups[0].items.map(item => item.question), ["Question 1"]);
  assert.deepEqual(result.redesignFaqGroups[0].items.map(item => item.question), ["Question 2", "Question 3"]);
  assert.equal(mapCmsResourcePage(page({ pageKey: "faqs", faqGroups: [group] })).redesignFaqGroups, undefined);
});

test("Long Stays requires CMS copy and omits unavailable property relationships", () => {
  assert.throws(() => mapCmsResourcePage(page({ pageKey: "long-stays" })), /Required editorial content/);
  const result = mapCmsResourcePage(page({ pageKey: "long-stays", longStay: {
    introduction: "A month or longer", audiences: [{ title: "Work", description: "For a longer assignment" }],
    steps: [{ title: "Discuss options", description: "Call reservations" }], featuredProperties: [999, null],
  } }));
  assert.equal(result.pageKey, "long-stays");
  assert.deepEqual(result.properties, []);
  assert.equal(getResourcePagePath("long-stays"), "/long-stays/");
  assert.deepEqual(getResourcePageRevalidationPaths(page({ pageKey: "long-stays", _status: "published" })).sort(), ["/en/long-stays", "/ja/long-stays"]);
});
