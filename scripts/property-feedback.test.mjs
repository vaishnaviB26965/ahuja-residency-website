import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { editVisibleText, propertyCopyChanges, removeReviewedMedia, reviewAmenityGroups } from "./property-feedback.ts";

test("copy edits preserve identifiers, URLs and other properties, reject drift, and can be replayed", () => {
  const before = { slug: "old-copy", summary: "Old sentence. Old sentence.", detailBlocks: [{ id: "Old sentence.", blockType: "paragraph", text: "Old sentence." }], image: { filename: "Old sentence.", url: "https://example.com/Old sentence." } };
  const edits = [{ from: "Old sentence.", to: "Reviewed sentence." }];
  const after = editVisibleText(before, edits);
  assert.equal(after.summary, "Reviewed sentence. Reviewed sentence.");
  assert.equal(after.detailBlocks[0].id, before.detailBlocks[0].id);
  assert.deepEqual(after.image, before.image);
  assert.deepEqual(editVisibleText(after, edits), after);
  assert.equal(before.detailBlocks[0].text, "Old sentence.");
  assert.throws(() => editVisibleText({ summary: "Unrelated content" }, edits), /changed since review/);
  assert.throws(() => editVisibleText(before, [{ from: "Old", to: "Old and new" }]), /must not contain/);
});

test("localized facts remain visible in both page variants and retain IDs during repeated updates", () => {
  const property = { slug: "air-by-ahuja-residences", detailBlocks: [{ id: "existing", blockType: "paragraph", text: "Keep this introduction" }] };
  const plan = { property: property.slug, sections: [{ key: "dining", heading: { en: "Dining", ja: "お食事" }, paragraphs: [{ en: "Reviewed dining facts", ja: "確認済みのお食事情報" }] }] };
  const first = propertyCopyChanges(property, plan, "en");
  const saved = { ...property, ...first, detailBlocks: first.detailBlocks.map((block, index) => ({ ...block, id: block.id ?? `saved-${index}` })) };
  assert.deepEqual(propertyCopyChanges(saved, plan, "en"), {});
  const japanese = propertyCopyChanges(saved, plan, "ja");
  assert.deepEqual(japanese.detailBlocks.map((block) => block.id), saved.detailBlocks.map((block) => block.id));
  assert.equal(japanese.detailBlocks[0].text, "Keep this introduction");
  assert.equal(japanese.detailBlocks[1].blockType, "list");
  assert.equal(japanese.detailBlocks[1].items[0].text, "確認済みのお食事情報");
  assert.equal(japanese.detailBlocks[1].items[0].lead, "お食事");
  assert.throws(() => propertyCopyChanges({ ...property, slug: "different-property" }, plan, "en"), /different property/);
});

test("amenity review changes relationships without mutating reusable records or unrelated facilities", () => {
  const groups = [{ id: "property", title: "Hotel amenities", amenities: [1, 2, 3] }, { id: "room", title: "Room amenities", amenities: [4] }];
  const names = new Map([[1, "Fitness centre"], [2, "Rooftop lounge"], [3, "Free parking"], [4, "Visitor parking"], [5, "Sky Pavilion (Rooftop Lounge)"], [6, "Dining Room"]]);
  const result = reviewAmenityGroups(groups, names, ["FITNESS CENTRE"], new Map([[2, 5]]), [6, 6]);
  assert.deepEqual(result, [{ ...groups[0], amenities: [5, 3, 6] }, groups[1]]);
  assert.deepEqual(groups[0].amenities, [1, 2, 3]);
  assert.equal(names.get(2), "Rooftop lounge");
  assert.deepEqual(reviewAmenityGroups(result, names, ["Fitness centre"], new Map([[2, 5]]), [6]), result);
});

test("removing a reviewed photo preserves matching crops and refuses to strand a hero or room", () => {
  const property = { heroImages: [1, 2], heroImageFocalPoints: [{ x: 10, y: 20 }, { x: 70, y: 80 }], galleryImages: [1, 2], listingImage: 1, seo: { title: "Keep title", image: 1 }, rooms: [{ key: "deluxe", images: [1, 2] }] };
  const media = new Map([[1, "retired-photo.jpeg"], [2, "approved-photo.jpeg"]]);
  const result = removeReviewedMedia(property, ["retired-photo.jpeg"], media);
  assert.deepEqual(result.heroImages, [2]);
  assert.deepEqual(result.heroImageFocalPoints, [{ x: 70, y: 80 }]);
  assert.equal(result.listingImage, 2);
  assert.deepEqual(result.seo, { title: "Keep title", image: 2 });
  assert.throws(() => removeReviewedMedia(property, [...media.values()], media), /replacement hero/);
  assert.throws(() => removeReviewedMedia({ ...property, rooms: [{ key: "deluxe", images: [1] }] }, ["retired-photo.jpeg"], media), /replacement room/);
});

test("checked-in feedback targets retained property URLs and includes complete localized additions", async () => {
  const directory = new URL("./data/property-feedback/", import.meta.url);
  const routes = await readFile(new URL("../src/i18n/public-routes.txt", import.meta.url), "utf8");
  for (const file of await readdir(directory)) {
    if (!file.endsWith(".json")) continue;
    const plan = JSON.parse(await readFile(new URL(file, directory), "utf8"));
    assert.ok(routes.includes(`/hotels/${plan.property}/`), file);
    assert.ok(plan.source.tab && plan.source.rows.every((row) => Number.isInteger(row) && row > 1), file);
    for (const copy of [...(plan.addAmenities ?? []), ...(plan.renameAmenities ?? []).map((item) => item.to), ...(plan.sections ?? []).flatMap((section) => [section.heading, ...section.paragraphs]), ...(plan.faqs?.items ?? []).flatMap((faq) => [faq.question, faq.answer])]) assert.ok(copy.en?.trim() && copy.ja?.trim(), file);
    for (const edit of plan.textEdits ?? []) assert.ok(edit.from && (edit.from === edit.to || !edit.to.includes(edit.from)), file);
  }
});

test("reviewed copy corrections also reach hotel listing summaries", () => {
  const property = { slug: "example", summary: "Existing property", redesignSummary: "Incorrect park-facing claim" };
  const plan = { property: "example", source: { tab: "SAGE", rows: [2] }, textEdits: [{ from: "Incorrect park-facing claim", to: "South Delhi apartments" }] };
  assert.deepEqual(propertyCopyChanges(property, plan, "en"), { redesignSummary: "South Delhi apartments" });
});
