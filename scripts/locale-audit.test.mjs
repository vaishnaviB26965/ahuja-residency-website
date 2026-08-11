import assert from "node:assert/strict";
import test from "node:test";

import { auditMessages } from "./locale-audit.mjs";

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
