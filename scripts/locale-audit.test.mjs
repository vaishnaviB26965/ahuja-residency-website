import assert from "node:assert/strict";
import test from "node:test";

import { auditLocalizedContent, auditMessages } from "./locale-audit.mjs";
import { auditLocalizedSource } from "./localized-source-audit.mjs";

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
    result.errors.includes("ja:labels.rewritten must contain Japanese text"),
  );
});

test("rejects English residue mixed into Japanese messages", () => {
  const result = auditMessages(
    { labels: { copy: "This entire sentence remains English." } },
    { labels: { copy: "This entire sentence remains English. あ" } },
  );

  assert.ok(
    result.errors.includes(
      'ja:labels.copy contains unapproved Latin text "This entire sentence remains English"',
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
      "ja:site.name must contain Japanese text",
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

test("accepts Japanese listing titles with scoped official Latin names", () => {
  const source = {
    listings: { hotel: { title: "Example Hotel – Gurugram" } },
  };
  const translated = {
    listings: { hotel: { title: "Example Hotel – グルグラム" } },
  };
  const japaneseLatinPathPatterns = [
    /^<root>\.listings\.[^.]+\.title$/,
  ];
  const result = auditLocalizedContent(
    source,
    translated,
    { japaneseLatinPathPatterns },
  );
  const unscoped = auditLocalizedContent(source, translated);
  const untranslated = auditLocalizedContent(source, source, {
    japaneseLatinPathPatterns,
  });

  assert.deepEqual(result.errors, []);
  assert.ok(unscoped.errors.some((error) => error.includes("unapproved Latin")));
  assert.ok(
    untranslated.errors.some((error) => error.includes("must be translated")),
  );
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

test("accepts invariant post structure and linked URL text", () => {
  const result = auditLocalizedContent(
    {
      date: "2025-03-24T12:39:47",
      block: {
        type: "paragraph",
        text: "https://example.com/news/",
        href: "https://example.com/news/",
      },
    },
    {
      date: "2025-03-24T12:39:47",
      block: {
        type: "paragraph",
        text: "https://example.com/news/",
        href: "https://example.com/news/",
      },
    },
  );

  assert.deepEqual(result, { errors: [], valueCount: 4 });
});

test("requires name fields to be explicitly invariant", () => {
  const unclassified = auditLocalizedContent(
    { card: { name: "Managed Housing" } },
    { card: { name: "Managed Housing" } },
  );
  const approved = auditLocalizedContent(
    { people: [{ name: "Akira Ahuja" }] },
    { people: [{ name: "Akira Ahuja" }] },
    { invariantPathPatterns: [/^<root>\.people\[\d+\]\.name$/] },
  );

  assert.ok(
    unclassified.errors.includes(
      "ja:<root>.card.name must be translated or explicitly allowlisted",
    ),
  );
  assert.deepEqual(approved, { errors: [], valueCount: 1 });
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
    result.errors.includes("ja:<root>.rewritten must contain Japanese text"),
  );
});

test("preserves English AM and PM meaning in Japanese", () => {
  const changed = auditLocalizedContent(
    { hours: "7:30 AM – 10:30 PM" },
    { hours: "7:30～10:30" },
  );
  const preserved = auditLocalizedContent(
    { hours: "7:30 AM – 10:30 PM" },
    { hours: "午前7:30～午後10:30" },
  );
  const preservedLowercase = auditLocalizedContent(
    { hours: "Check-in is at 2:00 pm" },
    { hours: "チェックインは午後2:00です" },
  );

  assert.ok(
    changed.errors.includes(
      "ja:<root>.hours changes AM/PM meaning: expected 1 午前 and 1 午後, received 0 午前 and 0 午後",
    ),
  );
  assert.deepEqual(preserved, { errors: [], valueCount: 1 });
  assert.deepEqual(preservedLowercase, { errors: [], valueCount: 1 });
});

test("does not mistake the verb am for a time marker", () => {
  const result = auditLocalizedContent(
    { quote: "I am stay 8days." },
    { quote: "8日間滞在しました。" },
  );

  assert.deepEqual(result, { errors: [], valueCount: 1 });
});

test("rejects guest-facing literals in declared localized source", () => {
  const errors = auditLocalizedSource(`
    export function Example({content}) {
      return <><p>Contact Us</p><Widget copy={"Still English"} heading={\`Welcome \${content.name}\`} /><input aria-label="Email" /><div className="layout" id="safe" /></>;
    }
  `, "Example.tsx");

  assert.equal(errors.length, 4);
  assert.ok(errors.every((error) => error.includes("guest-facing literal")));
});

test("accepts localized source values supplied through expressions", () => {
  const errors = auditLocalizedSource(`
    export function Example({content}) {
      return <><main data-site-design="new"><p>{content.copy}</p></main><Widget propertyType="hotel" enquiryHref="#venue-enquiry" title={content.title} /><button aria-controls="details-panel" /><input aria-describedby="email-help" name="email" /><span aria-hidden="true">‹</span><iframe referrerPolicy="no-referrer-when-downgrade" title={content.mapTitle} /></>;
    }
  `, "Example.tsx");

  assert.deepEqual(errors, []);
});

test("does not treat custom name props as technical HTML attributes", () => {
  const errors = auditLocalizedSource(
    `export function Example() { return <Profile name="Managed Housing" />; }`,
    "Example.tsx",
  );

  assert.equal(errors.length, 1);
});

test("rejects changed content tokens", () => {
  const result = auditLocalizedContent(
    {
      description:
        "Call +91 1234, email stays@example.com, visit https://example.com/{slug}, or see www.example.com.",
    },
    {
      description:
        "+91 5678に電話するか、info@example.com、https://example.jp/{path}、またはwww.example.jpをご利用ください。",
    },
  );

  for (const tokenType of [
    "placeholders",
    "URLs",
    "email addresses",
    "domains",
    "numbers",
  ]) {
    assert.ok(result.errors.some((error) => error.includes(tokenType)));
  }
});
