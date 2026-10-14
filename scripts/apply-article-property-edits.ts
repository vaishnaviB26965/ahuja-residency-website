/** Rehearse requested editorial edits locally; shared publication uses DEPLOYMENT.md. */
import { isDeepStrictEqual } from "node:util";
import { getPayload } from "payload";
import config from "../src/payload.config";
import copyEdits from "./data/amenity-copy-edits.json";
import sources from "./data/news-source-links.json";
import { appendNewsSource, deduplicateAmenities } from "./editorial-cleanup";

const database = new URL(process.env.DATABASE_URL ?? "");
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" || !["localhost", "127.0.0.1"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences") {
  throw new Error("Restricted to the disposable local Docker fixture. Use authenticated Production CMS for shared publication.");
}
const apply = process.argv.includes("apply");
const payload = await getPayload({ config });
const edits: Record<string, string> = copyEdits;
try {
  const user = (await payload.find({ collection: "users", where: { role: { equals: "administrator" } }, limit: 1, depth: 0 })).docs[0];
  if (!user) throw new Error("The local fixture needs an existing administrator.");
  const access = { user, overrideAccess: false, context: { disableRevalidate: true }, draft: false } as const;
  const amenities = (await payload.find({ collection: "amenities", limit: 1000, depth: 0, locale: "en", ...access })).docs;
  const properties = (await payload.find({ collection: "properties", limit: 100, depth: 0, locale: "en", ...access })).docs;
  const posts = (await payload.find({ collection: "posts", limit: 100, depth: 0, locale: "en", ...access })).docs;
  for (const source of sources) if (!posts.some((post) => post.slug === source.slug && post.postType === "news")) throw new Error(`Missing news post: ${source.slug}`);
  const renamed = new Map(amenities.map((amenity) => [amenity.id, { ...amenity, name: edits[amenity.name] ?? amenity.name }]));
  // Validate all relationships before any writes; then report only public labels/counts.
  const propertyPlans = properties.map((property) => ({ property, groups: deduplicateAmenities(property.featureGroups ?? [], renamed) }));
  let names = 0, relationships = 0, news = 0;
  for (const amenity of amenities) {
    const name = renamed.get(amenity.id)!.name;
    if (name === amenity.name) continue;
    if (apply) await payload.update({ collection: "amenities", id: amenity.id, locale: "en", ...access, data: { name } });
    names++;
  }
  for (const { property, groups } of propertyPlans) {
    if (isDeepStrictEqual(groups, property.featureGroups ?? [])) continue;
    const before = (property.featureGroups ?? []).reduce((n, group) => n + group.amenities.length, 0);
    const after = groups.reduce((n, group) => n + group.amenities.length, 0);
    if (apply) await payload.update({ collection: "properties", id: property.id, locale: "en", ...access, data: { featureGroups: groups } });
    relationships += before - after;
  }
  for (const source of sources) {
    const id = posts.find((post) => post.slug === source.slug)!.id;
    for (const locale of ["en", "ja"] as const) {
      const post = await payload.findByID({ collection: "posts", id, locale, depth: 0, fallbackLocale: false, ...access });
      const content = appendNewsSource(post.content, source.url, source.label[locale]);
      if (isDeepStrictEqual(post.content, content)) continue;
      if (apply) await payload.update({ collection: "posts", id, locale, ...access, data: { content } });
      news++;
    }
  }
  console.log(`${apply ? "Applied" : "Planned"}: ${names} amenity names, ${relationships} duplicate property references, ${news} localized news source links. Reviewed ${properties.length} properties.`);
} finally {
  await payload.destroy();
}
