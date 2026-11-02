/** Rehearse the frontend-to-CMS migration locally. Shared releases use DEPLOYMENT.md. */
import { readFile } from "node:fs/promises";
import { createLocalReq, getPayload } from "payload";
import { mediaBrowserUploadMaxBytes } from "../src/cms/media-storage-policy";
import config from "../src/payload.config";
import type { TeamMember } from "../src/payload-types";

const database = new URL(process.env.DATABASE_URL ?? "");
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" || !["localhost", "127.0.0.1"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences") {
  throw new Error("Restricted to the disposable Docker fixture. Shared publication uses authenticated Production CMS.");
}
type Copy = Pick<TeamMember, "name" | "role" | "biography" | "fullBiography">;
type Source = Pick<TeamMember, "section" | "sortOrder" | "showOnPartner" | "linkedin"> & {
  key: string; image?: string; portraitKey?: string; sourceSystem?: string; en: Copy; ja: Copy;
};
const source: Source[] = JSON.parse(await readFile(new URL("./data/team-members.json", import.meta.url), "utf8"));
const payload = await getPayload({ config });
const apply = process.argv.includes("apply");

async function downloadPortrait(item: Source) {
  if (!item.image) throw new Error("A portrait source is required for download.");
  const url = new URL(item.image);
  if (url.origin !== "https://ahujaresidences.com" || !url.pathname.startsWith("/wp-content/uploads/")) throw new Error("Unexpected portrait source.");
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(20_000) });
  const mimetype = response.headers.get("content-type")?.split(";")[0];
  const extension = ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as Record<string, string>)[mimetype ?? ""];
  if (!response.ok || !response.body || !extension) throw new Error(`${item.key}: portrait download failed or is not an approved image type.`);
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = response.body.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > mediaBrowserUploadMaxBytes) throw new Error(`${item.key}: portrait exceeds the Media upload limit.`);
      chunks.push(value);
    }
  } finally {
    await reader.cancel();
    reader.releaseLock();
  }
  return { data: Buffer.concat(chunks), name: `team-${item.key}.${extension}`, mimetype: mimetype!, size };
}
try {
  const user = (await payload.find({ collection: "users", where: { role: { equals: "administrator" } }, limit: 1, depth: 0 })).docs[0];
  if (!user) throw new Error("An existing local administrator is required.");
  const req = await createLocalReq({ user, context: { disableRevalidate: true } }, payload);
  const access = { req, overrideAccess: false } as const;
  // Resolve the complete plan before writing. Existing profiles are never overwritten.
  const plan = [];
  for (const item of source) {
    const existing = await payload.find({ collection: "team-members", depth: 0, limit: 1, where: { and: [
      { "importSource.system": { equals: item.sourceSystem ?? "frontend-team" } },
      { "importSource.recordId": { equals: item.key } },
    ] }, ...access });
    if (existing.docs.length) continue;
    const media = item.portraitKey || item.image
      ? (await payload.find({ collection: "media", depth: 0, limit: 2, where: item.portraitKey ? { and: [
        { "importSource.system": { equals: "team-profile-portrait" } },
        { "importSource.recordId": { equals: item.portraitKey } },
      ] } : { "importSource.url": { equals: item.image } }, ...access })).docs
      : [];
    if (media.length > 1) throw new Error(`${item.key}: multiple Media originals need reconciliation.`);
    if (item.portraitKey && !media.length) throw new Error(`${item.key}: import the approved portrait into Media first.`);
    plan.push({ item, portrait: media[0]?.id, file: apply && item.image && !media.length ? await downloadPortrait(item) : undefined });
  }
  if (apply && plan.length) {
    const transactionID = await payload.db.beginTransaction();
    if (!transactionID) throw new Error("A transaction is required to import Team profiles atomically.");
    req.transactionID = transactionID;
    try {
      for (const { item, portrait: existingPortrait, file } of plan) {
        let portrait = existingPortrait;
        if (!portrait && item.image) {
          if (!file) throw new Error(`${item.key}: portrait is missing.`);
          const media = await payload.create({ collection: "media", locale: "en", ...access, file, data: {
            alt: item.en.name, decorative: false,
            importSource: { system: "frontend-team", recordId: item.key, url: item.image, importedAt: new Date().toISOString() },
          } });
          await payload.update({ collection: "media", id: media.id, locale: "ja", ...access, data: { alt: item.ja.name } });
          portrait = media.id;
        }
        const member = await payload.create({ collection: "team-members", locale: "en", ...access, data: {
          ...item.en, portrait, section: item.section, sortOrder: item.sortOrder,
          showOnPartner: item.showOnPartner, linkedin: item.linkedin, _status: "draft",
          importSource: { system: item.sourceSystem ?? "frontend-team", recordId: item.key, url: item.image ?? item.linkedin, importedAt: new Date().toISOString() },
        } });
        await payload.update({ collection: "team-members", id: member.id, locale: "ja", ...access, data: { ...item.ja, _status: "draft" } });
        await payload.update({ collection: "team-members", id: member.id, locale: "en", ...access, data: { _status: "published" } });
      }
      if (req.transactionID) await payload.db.commitTransaction(req.transactionID);
    } catch (error) {
      if (req.transactionID) await payload.db.rollbackTransaction(req.transactionID);
      throw error;
    }
  }
  console.log(`${apply ? "Imported locally" : "Validated"}: ${plan.length} new bilingual Team profiles; ${source.length - plan.length} existing profiles preserved.`);
} finally {
  await payload.destroy();
}
