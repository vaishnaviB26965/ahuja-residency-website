import type { Amenity, Post, Property } from "../src/payload-types.ts";

/** Keep the first occurrence without deleting reusable CMS records. */
export function deduplicateAmenities(
  groups: NonNullable<Property["featureGroups"]>,
  amenities: ReadonlyMap<number, Pick<Amenity, "name">>,
) {
  const seen = new Set<string>();
  return groups.map((group) => ({
    ...group,
    amenities: group.amenities.filter((relation) => {
      const id = typeof relation === "number" ? relation : relation.id;
      const amenity = amenities.get(id);
      if (!amenity) throw new Error(`Missing amenity ${id}`);
      const key = amenity.name.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  })).filter((group) => group.amenities.length > 0);
}

export function appendNewsSource(content: Post["content"], href: string, label: string): Post["content"] {
  if (new URL(href).protocol !== "https:") throw new Error("News sources require HTTPS");
  // Existing publisher links retain their block and inline IDs and formatting.
  let found = false;
  const updated = content.map((block) => {
    if (block.blockType !== "paragraph") return block;
    return { ...block, content: block.content.map((inline) => {
      if (inline.href !== href) return inline;
      found = true;
      return { ...inline, text: label };
    }) };
  });
  return found ? updated : [...updated, { blockType: "paragraph", content: [{ text: label, href }] }];
}
