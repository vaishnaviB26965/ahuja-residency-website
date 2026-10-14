/** Local rehearsal only. Shared publication requires authenticated Production CMS. */
import { readFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { getPayload } from "payload";
import config from "../src/payload.config";
import type { LocalizedCopy } from "./property-feedback";
import type { SiteSetting } from "../src/payload-types";

const database = new URL(process.env.DATABASE_URL ?? "");
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" || !["localhost", "127.0.0.1"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences") throw new Error("Restricted to the disposable Docker fixture. Shared publication uses authenticated Production CMS.");
const plan: { email: string; sortProperties: { slug: string; sortOrder: number }[]; upcomingHotels: { name: LocalizedCopy; description: LocalizedCopy }[] } = JSON.parse(await readFile(new URL("./data/overall-feedback.json", import.meta.url), "utf8"));
const apply = process.env.APPLY_OVERALL_FEEDBACK === "1";
const payload = await getPayload({ config });
try {
  const user = (await payload.find({ collection: "users", where: { role: { equals: "administrator" } }, select: { role: true }, limit: 1, depth: 0 })).docs[0];
  if (!user) throw new Error("An existing local administrator is required");
  const access = { user, overrideAccess: false, context: { disableRevalidate: true }, draft: false } as const;
  let changedProperties = 0, changedSettings = 0;
  for (const item of plan.sortProperties) {
    const matches = await payload.find({ collection: "properties", where: { slug: { equals: item.slug } }, depth: 0, limit: 2, ...access });
    const property = matches.docs[0];
    if (matches.totalDocs !== 1 || property.propertyType !== "hotel") throw new Error(`${item.slug}: expected one existing hotel`);
    if (property.sortOrder !== item.sortOrder) {
      changedProperties++;
      if (apply) await payload.update({ collection: "properties", id: property.id, ...access, data: { sortOrder: item.sortOrder } });
    }
  }
  let english = await payload.findGlobal({ slug: "site-settings", locale: "en", fallbackLocale: false, ...access });
  const hotels = structuredClone(english.upcomingHotels ?? []);
  for (const item of plan.upcomingHotels) {
    if (!item.name.en || !item.name.ja || !item.description.en || !item.description.ja) throw new Error("Every announcement requires complete EN/JA copy");
    const existing = hotels.find((hotel) => hotel.name === item.name.en);
    if (existing) existing.description = item.description.en;
    else hotels.push({ name: item.name.en, description: item.description.en });
  }
  const data: Partial<SiteSetting> = {};
  if (english.email !== plan.email) data.email = plan.email;
  if (!isDeepStrictEqual(hotels, english.upcomingHotels ?? [])) data.upcomingHotels = hotels;
  if (Object.keys(data).length) {
    changedSettings++;
    if (apply) english = await payload.updateGlobal({ slug: "site-settings", locale: "en", ...access, data });
  }
  if (apply) {
    const japanese = await payload.findGlobal({ slug: "site-settings", locale: "ja", fallbackLocale: false, ...access });
    const localized = (japanese.upcomingHotels ?? []).map((hotel) => {
      const source = english.upcomingHotels?.find((candidate) => candidate.id === hotel.id);
      const item = plan.upcomingHotels.find((candidate) => candidate.name.en === source?.name);
      return item ? { ...hotel, name: item.name.ja, description: item.description.ja } : hotel;
    });
    if (!isDeepStrictEqual(localized, japanese.upcomingHotels ?? [])) {
      changedSettings++;
      await payload.updateGlobal({ slug: "site-settings", locale: "ja", ...access, data: { upcomingHotels: localized } });
    }
  }
  console.log({ mode: apply ? "applied locally" : "planned", changedProperties, changedSettings });
} finally { await payload.destroy(); }
