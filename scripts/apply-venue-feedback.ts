/** Local rehearsal only. Shared publication requires authenticated Production CMS. */
import { readFile } from "node:fs/promises";
import { getPayload } from "payload";
import config from "../src/payload.config";
import type { Venue } from "../src/payload-types";
import type { LocalizedCopy } from "./property-feedback";

type Review = { key: string; property: string; unpublish?: boolean; name?: LocalizedCopy; summary?: LocalizedCopy; venueType?: Venue["venueType"] };
const database = new URL(process.env.DATABASE_URL ?? "");
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" || !["localhost", "127.0.0.1"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences") throw new Error("Restricted to the disposable Docker fixture. Shared publication uses authenticated Production CMS.");
const plan: Review[] = JSON.parse(await readFile(new URL("./data/venue-feedback.json", import.meta.url), "utf8"));
const apply = process.env.APPLY_VENUE_FEEDBACK === "1";
const payload = await getPayload({ config });
try {
  const user = (await payload.find({ collection: "users", where: { role: { equals: "administrator" } }, select: { role: true }, limit: 1, depth: 0 })).docs[0];
  if (!user) throw new Error("An existing local administrator is required");
  const access = { user, overrideAccess: false, context: { disableRevalidate: true } } as const;
  let changes = 0;
  for (const item of plan) {
    const property = (await payload.find({ collection: "properties", where: { slug: { equals: item.property } }, limit: 1, depth: 0, ...access })).docs[0];
    if (!property) throw new Error(`Missing property ${item.property}`);
    let venue = (await payload.find({ collection: "venues", where: { key: { equals: item.key } }, limit: 1, depth: 0, locale: "en", ...access })).docs[0];
    if (venue && venue.property !== property.id) throw new Error(`${item.key}: property identity changed`);
    if (item.unpublish) {
      if (venue && venue._status !== "draft") {
        changes++;
        if (apply) await payload.update({ collection: "venues", id: venue.id, ...access, data: { _status: "draft" } });
      }
      continue;
    }
    if (!item.name?.en || !item.name.ja || !item.summary?.en || !item.summary.ja || !item.venueType) throw new Error(`${item.key}: incomplete localized review`);
    if (!venue) {
      changes++;
      if (apply) venue = await payload.create({ collection: "venues", ...access, locale: "en", data: { key: item.key, property: property.id, venueType: item.venueType, name: item.name.en, summary: item.summary.en, images: [], _status: "published" } });
    }
    if (!venue) continue;
    for (const locale of ["en", "ja"] as const) {
      const current = locale === "en" ? venue : await payload.findByID({ collection: "venues", id: venue.id, locale, fallbackLocale: false, depth: 0, ...access });
      if (current.name !== item.name[locale] || current.summary !== item.summary[locale]) {
        changes++;
        if (apply) await payload.update({ collection: "venues", id: venue.id, ...access, locale, data: { name: item.name[locale], summary: item.summary[locale] } });
      }
    }
  }
  console.log({ mode: apply ? "applied locally" : "planned", changes });
} finally { await payload.destroy(); }
