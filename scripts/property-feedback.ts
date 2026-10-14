import { isDeepStrictEqual } from "node:util";
import type { Property } from "../src/payload-types.ts";

export type TextEdit = { from: string; to: string };
export type LocalizedCopy = { en: string; ja: string };
export type PropertyFeedback = {
  property: string;
  source: { tab: string; rows: number[] };
  textEdits?: TextEdit[];
  set?: Partial<Pick<Property, "summary" | "redesignOverview" | "name" | "listingTitle" | "googleReviewsUrl">>;
  removeSections?: string[];
  sections?: { key: string; heading: LocalizedCopy; paragraphs: LocalizedCopy[] }[];
  removeAmenities?: string[];
  addAmenities?: LocalizedCopy[];
  renameAmenities?: { from: string; to: LocalizedCopy }[];
  removeTestimonials?: string[];
  removeMedia?: string[];
  clearNearby?: boolean;
  faqs?: { replace?: boolean; items: { key: string; question: LocalizedCopy; answer: LocalizedCopy }[] };
  faqEdits?: { key: string; edits: TextEdit[] }[];
};

const textFields = ["summary", "redesignSummary", "redesignOverview", "name", "listingTitle", "listingAccessibleName", "detailBlocks", "rooms", "seo", "googleReviewsUrl"] as const;
const textKeys = new Set(["summary", "redesignSummary", "redesignOverview", "name", "listingTitle", "listingAccessibleName", "text", "lead", "description", "title", "label", "question", "answer"]);
export const normalizeAmenity = (name: string) => name.trim().toLocaleLowerCase("en");

/** Edit visible copy only: IDs, route keys, media names and URLs remain untouched. */
export function editVisibleText<T>(value: T, edits: TextEdit[]): T {
  let result: unknown = structuredClone(value);
  for (const { from, to } of edits) {
    if (!from) throw new Error("A text edit needs a non-empty source");
    if (to !== from && to.includes(from)) throw new Error("A replacement must not contain its source; use a complete sentence as the anchor");
    let found = false, alreadyUpdated = false;
    const visit = (item: unknown, key = ""): unknown => {
      if (typeof item === "string" && textKeys.has(key)) {
        if (to && item.includes(to)) alreadyUpdated = true;
        if (!item.includes(from)) return item;
        found = true;
        return item.split(from).join(to);
      }
      if (Array.isArray(item)) return item.map((entry) => visit(entry));
      if (item && typeof item === "object") return Object.fromEntries(Object.entries(item).map(([name, child]) => [name, visit(child, name)]));
      return item;
    };
    result = visit(result);
    if (!found && !alreadyUpdated && to) throw new Error(`Copy changed since review; missing: ${from}`);
  }
  return result as T;
}

export function propertyCopyChanges(property: Property, plan: PropertyFeedback, locale: "en" | "ja") {
  if (property.slug !== plan.property) throw new Error("Feedback targets a different property");
  const original = Object.fromEntries(textFields.map((key) => [key, property[key]]));
  const copy = locale === "en" ? editVisibleText(original, plan.textEdits ?? []) : structuredClone(original);
  if (locale === "en") Object.assign(copy, plan.set);
  let blocks = (copy.detailBlocks ?? []) as NonNullable<Property["detailBlocks"]>;
  if (locale === "en") for (const heading of plan.removeSections ?? []) {
    const start = blocks.findIndex((block) => block.blockType === "heading" && block.text === heading);
    if (start < 0) continue;
    const next = blocks.findIndex((block, index) => index > start && block.blockType === "heading");
    blocks.splice(start, (next < 0 ? blocks.length : next) - start);
  }
  for (const section of plan.sections ?? []) {
    const prefix = `review-${section.key}-`;
    const previous = blocks.filter((block) => block.blockName?.startsWith(prefix));
    const first = blocks.findIndex((block) => block.blockName?.startsWith(prefix));
    blocks = blocks.filter((block) => !block.blockName?.startsWith(prefix));
    // The redesigned page keeps fact lists while replacing legacy prose with its overview.
    const oldFacts = previous.find((block) => block.blockType === "list" && block.blockName === `${prefix}facts`);
    const facts = {
      ...oldFacts,
      blockType: "list" as const,
      blockName: `${prefix}facts`,
      ordered: false,
      items: section.paragraphs.map((paragraph, index) => ({
        ...(oldFacts?.blockType === "list" ? oldFacts.items[index] : undefined),
        lead: index === 0 ? section.heading[locale] : null,
        text: paragraph[locale],
      })),
    };
    blocks.splice(first < 0 ? blocks.length : first, 0, facts);
  }
  if (copy.detailBlocks || plan.sections?.length || plan.removeSections?.length) copy.detailBlocks = blocks;
  const changes: Partial<Property> = {};
  for (const key of textFields) if (!isDeepStrictEqual(copy[key], property[key])) Object.assign(changes, { [key]: copy[key] });
  if (locale === "en" && plan.clearNearby && property.nearbyGroups?.length) changes.nearbyGroups = [];
  return changes;
}

export function reviewAmenityGroups(
  groups: NonNullable<Property["featureGroups"]>,
  names: ReadonlyMap<number, string>,
  remove: string[],
  renamedIds: ReadonlyMap<number, number>,
  addedIds: number[],
) {
  const excluded = new Set(remove.map(normalizeAmenity));
  const seen = new Set<number>();
  const result = groups.map((group) => ({ ...group, amenities: group.amenities.flatMap((relation) => {
    const id = typeof relation === "number" ? relation : relation.id;
    const name = names.get(id);
    if (!name) throw new Error(`Missing amenity relationship: ${id}`);
    if (excluded.has(normalizeAmenity(name))) return [];
    const next = renamedIds.get(id) ?? id;
    if (seen.has(next)) return [];
    seen.add(next);
    return [next];
  }) }));
  const additions = addedIds.filter((id) => !seen.has(id) && (seen.add(id), true));
  if (additions.length) {
    if (result[0]) result[0].amenities.push(...additions);
    else throw new Error("The property needs an existing, localized amenity group before adding facilities");
  }
  return result.filter((group) => group.amenities.length);
}

export function removeReviewedMedia(property: Property, filenames: string[], media: ReadonlyMap<number, string>) {
  const removed = new Set(filenames);
  const id = (value: number | { id: number }) => typeof value === "number" ? value : value.id;
  const keep = (value: number | { id: number }) => !removed.has(media.get(id(value)) ?? "");
  const hero = property.heroImages.filter(keep);
  if (!hero.length) throw new Error("Removing these images needs an approved replacement hero first");
  const data: Partial<Property> = {};
  if (hero.length !== property.heroImages.length) {
    data.heroImages = hero.map(id);
    if (property.heroImageFocalPoints?.length) data.heroImageFocalPoints = property.heroImageFocalPoints.filter((_, index) => keep(property.heroImages[index]));
  }
  if (property.galleryImages?.some((image) => !keep(image))) data.galleryImages = property.galleryImages.filter(keep).map(id);
  for (const key of ["listingImage", "redesignListingImage", "redesignHomepageImage"] as const) if (property[key] && !keep(property[key]!)) data[key] = id(hero[0]);
  if (!keep(property.seo.image)) data.seo = { ...property.seo, image: id(hero[0]) };
  if (property.rooms?.some((room) => room.images.some((image) => !keep(image)))) {
    data.rooms = property.rooms.map((room) => {
      const images = room.images.filter(keep).map(id);
      if (!images.length) throw new Error(`${room.key}: an approved replacement room image is required`);
      return { ...room, images };
    });
  }
  return data;
}
