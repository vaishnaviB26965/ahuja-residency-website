import assert from "node:assert/strict";
import test from "node:test";
import type { Field } from "payload";
import { missingEditorTranslations } from "./editor-translations.ts";

const fields: Field[] = [{ type: "tabs", tabs: [{ label: "Banner", fields: [{ name: "slides", type: "array", fields: [
  { name: "title", label: "Heading", type: "text", localized: true, required: true },
  { name: "optional", label: "Optional copy", type: "text", localized: true },
  { name: "image", type: "upload", relationTo: "media" },
] }] }] }];

test("shared rows require each public language without treating shared images as translations", () => {
  assert.deepEqual(missingEditorTranslations(fields, { slides: [{ title: { en: "Heading", ja: "見出し" }, image: 1 }] }, ["en", "ja"]), []);
  assert.deepEqual(missingEditorTranslations(fields, { slides: [{ title: { en: "New row" }, image: 1 }] }, ["en", "ja"]), ["ja: slides 1 / Heading"]);
  assert.deepEqual(missingEditorTranslations(fields, { slides: [{ title: { en: "English-only page" } }] }, ["en"]), []);
});

test("optional copy may be absent everywhere; copy used in one language needs its counterpart", () => {
  assert.deepEqual(missingEditorTranslations(fields, { slides: [{ title: { en: "A", ja: "あ" }, optional: { en: "Caption", ja: " " } }] }, ["en", "ja"]), ["ja: slides 1 / Optional copy"]);
});
