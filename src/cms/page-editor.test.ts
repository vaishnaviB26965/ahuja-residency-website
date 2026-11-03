import assert from "node:assert/strict";
import test from "node:test";
import { mapPageEditorNode } from "./page-editor-data.ts";
import { isSafeEditorialLink, type EditorNode } from "./page-editor-schema.ts";
import { mergePageEditorUpdate, validatePageEditorContent } from "./page-editor-validation.ts";

test("page copy maps ordered paragraphs, images and intentionally blank capacity cells", () => {
  const schema: EditorNode = { kind: "group", fields: {
    paragraphs: { kind: "array", item: { kind: "textarea" } },
    image: { kind: "image" },
    capacity: { kind: "number", nullable: true, optional: true },
    optionalLink: { kind: "group", optional: true, fields: { label: { kind: "text" }, href: { kind: "text" } } },
  } };
  assert.deepEqual(mapPageEditorNode(schema, {
    paragraphs: [{ value: "First" }, { value: "次" }],
    image: { id: 1, url: "/api/media/file/photo.webp", prefix: "", alt: "Courtyard" },
    capacity: null, optionalLink: { label: null, href: null },
  }), { paragraphs: ["First", "次"], image: "/api/media/file/photo.webp", capacity: null });
  assert.throws(() => mapPageEditorNode({ kind: "image" }, 1), /not populated/);
  assert.throws(() => mapPageEditorNode({ kind: "text" }, null), /missing required/);
});

test("publishing requires complete alternative venue or photograph cards", () => {
  const fields: Record<string, EditorNode> = { card: { kind: "group", variants: [["venueKey", "imageKey"], ["image", "title"]], fields: {
    venueKey: { kind: "text", optional: true }, imageKey: { kind: "text", optional: true },
    image: { kind: "image", optional: true }, title: { kind: "text", optional: true },
  } } };
  assert.equal(validatePageEditorContent(fields, { card: { venueKey: "venue", imageKey: "hero" } }).length, 0);
  assert.equal(validatePageEditorContent(fields, { card: { image: 1, title: "Courtyard" } }).length, 0);
  assert.ok(validatePageEditorContent(fields, { card: { title: "Missing photograph" } }).length);
  assert.deepEqual(mergePageEditorUpdate({ banner: { title: "Old", image: 1 }, rows: [1] }, { banner: { title: "New" }, rows: [2] }), { banner: { title: "New", image: 1 }, rows: [2] });
});

test("editorial identifiers stay separate from Payload row IDs", () => {
  assert.deepEqual(mapPageEditorNode({ kind: "group", fields: {
    id: { kind: "select", storageName: "reference", options: ["gurugram"] },
  } }, { id: "internal-array-row-id", reference: "gurugram" }), { id: "gurugram" });
});

test("editable links reject executable and off-origin protocol-relative destinations", () => {
  for (const href of ["/about-us/", "/hotels?city=Delhi", "#find-a-stay", "https://example.com/", "tel:+918899770770", "mailto:reservations@example.com"]) assert.equal(isSafeEditorialLink(href), true, href);
  for (const href of ["javascript:alert(1)", "data:text/html,test", "//example.com", "/\\example.com", "/\nadmin", " http://example.com", "http://example.com"]) assert.equal(isSafeEditorialLink(href), false, href);
});
