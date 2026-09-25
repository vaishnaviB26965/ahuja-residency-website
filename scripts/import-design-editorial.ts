/** Local fixture rehearsal only. Shared content must use DEPLOYMENT.md's release flow. */
import { isDeepStrictEqual } from "node:util";
import { createHash } from "node:crypto";
import { getPayload } from "payload";
import config from "../src/payload.config";
import content from "./data/design-editorial.json";
import type { Locale } from "../src/i18n/locales";

const database = new URL(process.env.DATABASE_URL ?? "");
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" || !["localhost", "127.0.0.1"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences") {
  throw new Error("This import is restricted to the disposable local Docker fixture.");
}
const apply = process.argv.includes("apply");
const payload = await getPayload({ config });
const context = { disableRevalidate: true };
const rowId = (key: string) => createHash("sha256").update(key).digest("hex").slice(0, 24);
const locales: Locale[] = ["en", "ja"];
let writes = 0;
try {
  const administrators = await payload.find({ collection: "users", where: { role: { equals: "administrator" } }, limit: 1, depth: 0 });
  const user = administrators.docs[0];
  if (!user) throw new Error("The local fixture needs an existing administrator.");
  const access = { user, overrideAccess: false, context } as const;
  const properties = await payload.find({ collection: "properties", limit: 100, depth: 0, locale: "en", ...access });
  const propertyId = (slug: string) => {
    const property = properties.docs.find((item) => item.slug === slug);
    if (!property) throw new Error(`Missing property: ${slug}`);
    return property.id;
  };
  // Resolve every existing record before the first write; do not create stand-in properties.
  content.properties.forEach((item) => propertyId(item.slug));
  content.longStay.featuredSlugs.forEach(propertyId);
  const posts = await payload.find({ collection: "posts", limit: 100, depth: 0, ...access });
  for (const post of content.posts) if (!posts.docs.some((item) => item.slug === post.slug)) throw new Error(`Missing post: ${post.slug}`);
  const faqPage = (await payload.find({ collection: "pages", where: { pageKey: { equals: "faqs" } }, depth: 0, ...access })).docs[0];
  if (!faqPage) throw new Error("Missing current Help page");

  async function media(url: string) {
    const source = new URL(url);
    if (source.origin !== "https://ahujaresidences.com" || !source.pathname.startsWith("/wp-content/uploads/")) throw new Error("Unexpected design media origin");
    const existing = await payload.find({ collection: "media", where: { "importSource.url": { equals: url } }, limit: 1, depth: 0, ...access });
    if (!existing.docs[0]) throw new Error(`Import the approved original into Media before applying this content: ${url}`);
    return existing.docs[0].id;
  }

  for (const item of content.properties) {
    const image = item.image ? await media(item.image) : undefined;
    for (const locale of locales) {
      const existing = await payload.findByID({ collection: "properties", id: propertyId(item.slug), locale, depth: 0, ...access });
      const values = item[locale];
      if (existing.redesignSummary === values.redesignSummary && existing.redesignOverview === values.redesignOverview && (!image || existing.redesignListingImage === image)) continue;
      if (apply) { await payload.update({ collection: "properties", id: existing.id, locale, ...access, data: { ...values, ...(image ? { redesignListingImage: image } : {}) } }); writes++; }
    }
  }
  for (const item of content.posts) for (const locale of locales) {
    const id = posts.docs.find(p => p.slug === item.slug)!.id;
    const existing = await payload.findByID({ collection: "posts", id, locale, depth: 0, ...access });
    if (existing.redesignExcerpt === item[locale]) continue;
    if (apply) { await payload.update({ collection: "posts", id, locale, ...access, data: { redesignExcerpt: item[locale] } }); writes++; }
  }
  const faqIds: number[] = [];
  for (const item of content.faqs) {
    let id = (await payload.find({ collection: "faqs", where: { key: { equals: item.key } }, depth: 0, limit: 1, ...access })).docs[0]?.id;
    for (const locale of locales) {
      if (!apply) continue;
      if (id) {
        const existing = await payload.findByID({ collection: "faqs", id, locale, depth: 0, ...access });
        if (existing.question === item[locale].question && existing.answer === item[locale].answer) continue;
        await payload.update({ collection: "faqs", id, locale, ...access, data: item[locale] });
      } else {
        id = (await payload.create({ collection: "faqs", locale, ...access, data: { key: item.key, ...item[locale], _status: "published" } })).id;
      }
      writes++;
    }
    if (id) faqIds.push(id);
  }
  const hero = await media(content.longStay.heroImage);
  for (const locale of locales) {
    const groups = [
      { id: rowId("design-help-hotels"), key: "hotel-suites" as const, title: locale === "en" ? "Hotels" : "ホテル", openFirst: false, items: faqIds.slice(0, 6) },
      { id: rowId("design-help-apartments"), key: "service-apartments" as const, title: locale === "en" ? "Serviced Apartments" : "サービスアパートメント", openFirst: false, items: faqIds.slice(6) },
    ];
    if (apply) {
      const current = await payload.findByID({ collection: "pages", id: faqPage.id, locale, depth: 0, ...access });
      if (!isDeepStrictEqual(current.redesignFaqGroups, groups)) {
        await payload.update({ collection: "pages", id: faqPage.id, locale, ...access, data: { redesignFaqGroups: groups } }); writes++;
      }
    }
    const input = content.longStay[locale];
    const data = { ...input, heroImage: hero, longStay: { ...input.longStay,
      audiences: input.longStay.audiences.map((row, index) => ({ ...row, id: rowId(`long-stay-audience-${index}`) })),
      amenities: input.longStay.amenities.map((row, index) => ({ ...row, id: rowId(`long-stay-amenity-${index}`) })),
      steps: input.longStay.steps.map((row, index) => ({ ...row, id: rowId(`long-stay-step-${index}`) })),
      featuredProperties: content.longStay.featuredSlugs.map(propertyId),
    } };
    if (apply) {
      const existing = (await payload.find({ collection: "pages", where: { pageKey: { equals: "long-stays" } }, locale, depth: 0, limit: 1, ...access })).docs[0];
      if (existing) {
        const same = existing.title === data.title && existing.heroImage === hero && isDeepStrictEqual(existing.longStay, data.longStay) && isDeepStrictEqual(existing.seo, data.seo);
        if (!same) { await payload.update({ collection: "pages", id: existing.id, locale, ...access, data }); writes++; }
      } else { await payload.create({ collection: "pages", locale, ...access, data: { ...data, pageKey: "long-stays", _status: "published" } }); writes++; }
    }
  }
  console.log(`${apply ? "Imported" : "Validated"}: ${content.properties.length} properties, ${content.posts.length} excerpts, ${content.faqs.length} FAQs and Long Stays in EN/JA. ${writes} local writes.`);
} finally { await payload.destroy(); }
