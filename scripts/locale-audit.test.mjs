import assert from "node:assert/strict";
import test from "node:test";

import { auditLocalizedContent, auditMessages } from "./locale-audit.mjs";

test("accepts matching translated messages", () => {
  const result = auditMessages(
    {
      navigation: {
        greeting: "Hello {name}",
        nights: "{count, plural, one {# night} other {# nights}}",
      },
    },
    {
      navigation: {
        greeting: "こんにちは、{name}さん",
        nights: "{count, plural, one {#泊} other {#泊}}",
      },
    },
  );

  assert.deepEqual(result, { errors: [], messageCount: 2 });
});

test("reports missing and unmatched keys", () => {
  const result = auditMessages(
    { navigation: { home: "Home", menu: "Menu" } },
    { navigation: { home: "ホーム", extra: "追加" } },
  );

  assert.ok(result.errors.includes("ja:navigation.menu is missing"));
  assert.ok(
    result.errors.includes("ja:navigation.extra has no en counterpart"),
  );
});

test("reports blank values", () => {
  const result = auditMessages(
    { navigation: { home: "Home" } },
    { navigation: { home: "   " } },
  );

  assert.ok(result.errors.includes("ja:navigation.home must not be blank"));
});

test("rejects untranslated and English-only messages", () => {
  const result = auditMessages(
    { labels: { copied: "Submit", rewritten: "Managed Housing" } },
    { labels: { copied: "Submit", rewritten: "Corporate Housing" } },
  );

  assert.ok(
    result.errors.includes(
      "ja:labels.copied must be translated or explicitly allowlisted",
    ),
  );
  assert.ok(
    result.errors.includes(
      "ja:labels.rewritten contains unapproved English-only text",
    ),
  );
});

test("accepts approved invariant messages", () => {
  const result = auditMessages(
    { site: { name: "Ahuja Residences" } },
    { site: { name: "Ahuja Residences" } },
  );

  assert.deepEqual(result, { errors: [], messageCount: 1 });
});

test("rejects replacing one approved invariant with another", () => {
  const result = auditMessages(
    { site: { name: "Ahuja Rentals" } },
    { site: { name: "Ahuja Residences" } },
  );

  assert.ok(
    result.errors.includes(
      "ja:site.name contains unapproved English-only text",
    ),
  );
});

test("reports invalid or changed ICU messages", () => {
  const changed = auditMessages(
    { navigation: { greeting: "Hello {name}" } },
    { navigation: { greeting: "こんにちは {person}" } },
  );
  const invalid = auditMessages(
    { navigation: { greeting: "Hello {name}" } },
    { navigation: { greeting: "こんにちは {name" } },
  );

  assert.ok(
    changed.errors.some((error) => error.includes("changes the ICU structure")),
  );
  assert.ok(
    invalid.errors.some((error) => error.includes("contains invalid ICU syntax")),
  );
});

test("accepts structurally matching localized content", () => {
  const result = auditLocalizedContent(
    {
      hero: {
        slides: [{ image: "https://example.com/hero.webp", title: "Welcome" }],
      },
    },
    {
      hero: {
        slides: [
          { image: "https://example.com/hero.webp", title: "ようこそ" },
        ],
      },
    },
  );

  assert.deepEqual(result, { errors: [], valueCount: 2 });
});

test("rejects changed topology, blanks, and invariants", () => {
  const result = auditLocalizedContent(
    {
      hero: {
        slides: [{ image: "hero.webp", title: "Welcome" }],
      },
    },
    {
      hero: {
        slides: [{ image: "translated.webp", title: " " }, { image: "extra" }],
      },
    },
  );

  assert.ok(result.errors.some((error) => error.includes("must contain 1 items")));
  assert.ok(result.errors.some((error) => error.includes("must not be blank")));
  assert.ok(result.errors.some((error) => error.includes("must match the invariant")));
});

test("rejects changed invariant identifiers", () => {
  const result = auditLocalizedContent(
    { item: { id: "hotel-a" } },
    { item: { id: "hotel-b" } },
  );

  assert.ok(
    result.errors.includes(
      "ja:<root>.item.id must match the invariant English value",
    ),
  );
});

test("rejects untranslated and English-only content", () => {
  const result = auditLocalizedContent(
    { copied: "Managed Housing", rewritten: "Managed Housing" },
    { copied: "Managed Housing", rewritten: "Corporate Housing" },
  );

  assert.ok(
    result.errors.includes(
      "ja:<root>.copied must be translated or explicitly allowlisted",
    ),
  );
  assert.ok(
    result.errors.includes(
      "ja:<root>.rewritten contains unapproved English-only text",
    ),
  );
});

test("rejects changed content tokens", () => {
  const result = auditLocalizedContent(
    {
      description:
        "Call +91 1234, email stays@example.com, or visit https://example.com/{slug}.",
    },
    {
      description:
        "+91 5678に電話するか、info@example.comまたはhttps://example.jp/{path}をご利用ください。",
    },
  );

  for (const tokenType of [
    "placeholders",
    "URLs",
    "email addresses",
    "numbers",
  ]) {
    assert.ok(result.errors.some((error) => error.includes(tokenType)));
  }
});
