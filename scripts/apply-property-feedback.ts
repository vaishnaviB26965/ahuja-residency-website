/** Local rehearsal only. Shared publication requires authenticated Production CMS. */
import { readFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { getPayload } from "payload";
import config from "../src/payload.config";
import type { Amenity } from "../src/payload-types";
import { editVisibleText, normalizeAmenity, propertyCopyChanges, removeReviewedMedia, reviewAmenityGroups, type LocalizedCopy, type PropertyFeedback } from "./property-feedback";

const database = new URL(process.env.DATABASE_URL ?? "");
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" || !["localhost", "127.0.0.1"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences") throw new Error("Restricted to the disposable Docker fixture. Shared publication uses authenticated Production CMS.");
const name = process.env.PROPERTY_FEEDBACK_PLAN ?? "";
if (!/^[a-z0-9-]+$/.test(name)) throw new Error("Set PROPERTY_FEEDBACK_PLAN to a checked-in feedback filename");
const plan: PropertyFeedback = JSON.parse(await readFile(new URL(`./data/property-feedback/${name}.json`, import.meta.url), "utf8"));
const apply = process.env.APPLY_PROPERTY_FEEDBACK === "1";
const payload = await getPayload({ config });
try {
  const user = (await payload.find({ collection: "users", where: { role: { equals: "administrator" } }, select: { role: true }, limit: 1, depth: 0 })).docs[0];
  if (!user) throw new Error("The local fixture needs an existing administrator");
  const access = { user, overrideAccess: false, context: { disableRevalidate: true }, draft: false } as const;
  const result = await payload.find({ collection: "properties", where: { slug: { equals: plan.property } }, limit: 2, depth: 0, locale: "en", ...access });
  if (result.totalDocs !== 1) throw new Error("Expected one existing property; no fallback property will be created");
  const property = result.docs[0];
  const data = propertyCopyChanges(property, plan, "en");
  const amenities = (await payload.find({ collection: "amenities", limit: 1000, depth: 0, locale: "en", ...access })).docs;
  const byName = new Map(amenities.map((amenity) => [normalizeAmenity(amenity.name), amenity]));
  const byId = new Map(amenities.map((amenity) => [amenity.id, amenity.name]));
  let temporaryId = -1, createdAmenities = 0, changedFaqs = 0;
  async function resolveAmenity(copy: LocalizedCopy, template?: Amenity) {
    const existing = byName.get(normalizeAmenity(copy.en));
    if (existing) {
      if (existing.name !== copy.en) {
        if (apply) await payload.update({ collection: "amenities", id: existing.id, locale: "en", ...access, data: { name: copy.en } });
        existing.name = copy.en;
        byId.set(existing.id, copy.en);
      }
      return existing.id;
    }
    if (!copy.ja?.trim()) throw new Error(`Missing Japanese label for ${copy.en}`);
    const key = `${plan.property}-${copy.en}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
    let record: Amenity;
    if (apply) {
      record = await payload.create({ collection: "amenities", locale: "en", ...access, data: { key, name: copy.en, category: template?.category ?? "property", icon: typeof template?.icon === "number" ? template.icon : template?.icon?.id, _status: "published" } });
      await payload.update({ collection: "amenities", id: record.id, locale: "ja", ...access, data: { name: copy.ja } });
    } else record = { ...template, id: temporaryId--, key, name: copy.en } as Amenity;
    byName.set(normalizeAmenity(copy.en), record);
    byId.set(record.id, record.name);
    createdAmenities++;
    return record.id;
  }
  const renamed = new Map<number, number>();
  for (const change of plan.renameAmenities ?? []) {
    const original = byName.get(normalizeAmenity(change.from));
    if (original) renamed.set(original.id, await resolveAmenity(change.to, original));
  }
  const additions: number[] = [];
  for (const copy of plan.addAmenities ?? []) additions.push(await resolveAmenity(copy));
  if (plan.removeAmenities || plan.renameAmenities || plan.addAmenities) {
    const groups = reviewAmenityGroups(property.featureGroups ?? [], byId, plan.removeAmenities ?? [], renamed, additions);
    if (!isDeepStrictEqual(groups, property.featureGroups ?? [])) data.featureGroups = groups;
  }
  if (plan.removeMedia?.length) {
    const media = (await payload.find({ collection: "media", limit: 2000, depth: 0, ...access })).docs;
    Object.assign(data, removeReviewedMedia(property, plan.removeMedia, new Map(media.map((image) => [image.id, image.filename ?? ""]))));
  }
  if (plan.removeTestimonials?.length) {
    const reviews = (await payload.find({ collection: "testimonials", limit: 1000, depth: 0, ...access })).docs;
    const excluded = new Set(reviews.filter((review) => plan.removeTestimonials!.includes(review.author)).map((review) => review.id));
    const ids = (property.testimonials ?? []).map((review) => typeof review === "number" ? review : review.id).filter((id) => !excluded.has(id));
    if (!isDeepStrictEqual(ids, property.testimonials ?? [])) data.testimonials = ids;
  }
  const allFaqs = (await payload.find({ collection: "faqs", limit: 1000, depth: 0, locale: "en", ...access })).docs;
  for (const change of plan.faqEdits ?? []) {
    const faq = allFaqs.find((faq) => faq.key === change.key);
    if (!faq) throw new Error(`Missing existing FAQ: ${change.key}`);
    const edited = editVisibleText({ question: faq.question, answer: faq.answer }, change.edits);
    if (!isDeepStrictEqual(edited, { question: faq.question, answer: faq.answer })) {
      if (apply) await payload.update({ collection: "faqs", id: faq.id, locale: "en", ...access, data: edited });
      changedFaqs++;
    }
  }
  if (plan.faqs) {
    const ids = plan.faqs.replace ? [] : (property.faqs ?? []).map((faq) => typeof faq === "number" ? faq : faq.id);
    for (const item of plan.faqs.items) {
      let faq = allFaqs.find((faq) => faq.key === item.key);
      if (!faq) {
        if (apply) faq = await payload.create({ collection: "faqs", locale: "en", ...access, data: { key: item.key, question: item.question.en, answer: item.answer.en, _status: "published" } });
        else faq = { id: temporaryId--, key: item.key } as typeof allFaqs[number];
        changedFaqs++;
      } else if (faq.question !== item.question.en || faq.answer !== item.answer.en) {
        if (apply) await payload.update({ collection: "faqs", id: faq.id, locale: "en", ...access, data: { question: item.question.en, answer: item.answer.en } });
        changedFaqs++;
      }
      if (apply) {
        const japanese = await payload.findByID({ collection: "faqs", id: faq.id, locale: "ja", fallbackLocale: false, ...access });
        if (japanese.question !== item.question.ja || japanese.answer !== item.answer.ja) await payload.update({ collection: "faqs", id: faq.id, locale: "ja", ...access, data: { question: item.question.ja, answer: item.answer.ja } });
      }
      if (!ids.includes(faq.id)) ids.push(faq.id);
    }
    if (!isDeepStrictEqual(ids, property.faqs ?? [])) data.faqs = ids;
  }
  if (apply && Object.keys(data).length) await payload.update({ collection: "properties", id: property.id, locale: "en", ...access, data });
  if (apply && plan.sections?.length) {
    const japanese = await payload.findByID({ collection: "properties", id: property.id, locale: "ja", fallbackLocale: false, depth: 0, ...access });
    const changes = propertyCopyChanges(japanese, plan, "ja");
    if (Object.keys(changes).length) await payload.update({ collection: "properties", id: property.id, locale: "ja", ...access, data: changes });
  }
  console.log({ mode: apply ? "applied locally" : "planned", property: property.slug, fields: Object.keys(data), createdAmenities, changedFaqs, source: plan.source });
} finally { await payload.destroy(); }
