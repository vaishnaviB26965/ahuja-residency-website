/** Draft/publication regression against an owned, populated local CMS fixture only. */
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { getPayload } from "payload";
import config from "../src/payload.config";

const database = new URL(process.env.DATABASE_URL ?? "");
const origin = new URL(process.env.CMS_CHECK_ORIGIN ?? process.argv[2] ?? "http://localhost:3100");
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" ||
  !["localhost", "127.0.0.1"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences" ||
  !["localhost", "127.0.0.1"].includes(origin.hostname) || origin.protocol !== "http:") {
  throw new Error("Use only the opted-in isolated loopback CMS fixture.");
}
const payload = await getPayload({ config });
const users: number[] = [];
const tokens: Record<string, string> = {};
const title = `Photo title check ${randomUUID()}`;
const translatedTitle = `写真タイトル ${randomUUID()}`;
let propertyId: number | undefined;

async function request(path: string, role?: string, method = "GET", data?: unknown, previewCookie?: string) {
  const cookie = [role ? `payload-token=${tokens[role]}` : "", previewCookie].filter(Boolean).join("; ");
  return fetch(new URL(path, origin), { method, redirect: "manual",
    headers: { "Content-Type": "application/json", Origin: origin.origin, ...(cookie ? { Cookie: cookie } : {}) },
    ...(data ? { body: JSON.stringify(data) } : {}) });
}
async function successful(response: Response) {
  assert.ok(response.ok, `Unexpected HTTP ${response.status}`);
  return response.json();
}
async function hasVisibleTitle(path: string, value: string, role?: string, cookie?: string) {
  const response = await request(path, role, "GET", undefined, cookie);
  assert.equal(response.status, 200, path);
  return (await response.text()).includes(`>${value}</`);
}

try {
  assert.ok((await payload.count({ collection: "users", overrideAccess: true, where: { role: { equals: "administrator" } } })).totalDocs,
    "Provision a separate synthetic fixture administrator before running this check.");
  for (const role of ["administrator", "editor"] as const) {
    const email = `photo-title-${randomUUID()}@example.invalid`;
    const password = randomUUID() + randomUUID();
    const user = await payload.create({ collection: "users", overrideAccess: true, data: { email, password, role } });
    users.push(user.id);
    tokens[role] = (await successful(await request("/api/users/login", undefined, "POST", { email, password }))).token;
  }
  const list = await successful(await request("/api/properties?locale=en&depth=0&limit=1&where[_status][equals]=published", "administrator"));
  const original = list.docs[0];
  assert.ok(original?.heroImages.length, "A published property with photos is required.");
  assert.equal((original.photoTitles ?? []).length, 0, "Use an untitled fixture; existing editorial titles must not be overwritten.");
  propertyId = original.id;
  const path = `/api/properties/${propertyId}?depth=0`;
  const publicPath = `/${original.propertyType === "hotel" ? "hotels" : "service-apartments"}/${original.slug}/`;
  const rows = [{ id: randomUUID(), image: original.heroImages[0], title }];
  assert.equal((await request(`${path}&locale=en&draft=true`, undefined, "PATCH", { photoTitles: rows, _status: "draft" })).status, 403);
  await successful(await request(`${path}&locale=en&draft=true`, "editor", "PATCH", { photoTitles: rows, _status: "draft" }));
  const saved = await successful(await request(`${path}&locale=en&draft=true`, "editor"));
  assert.equal(saved.photoTitles[0].title, title);
  assert.deepEqual(saved.heroImages, original.heroImages, "Adding titles must preserve photo selection and order.");
  assert.equal((await successful(await request(`${path}&locale=en`))).photoTitles.length, 0);
  assert.equal(await hasVisibleTitle(`${publicPath}?design=new`, title), false);
  assert.equal((await request(`${path}&locale=en`, "editor", "PATCH", { _status: "published" })).status, 403);
  const preview = await request(`/api/preview?path=${encodeURIComponent(publicPath)}`, "editor");
  assert.equal(preview.status, 307);
  const cookie = preview.headers.getSetCookie().find(value => value.startsWith("__prerender_bypass="))?.split(";")[0];
  assert.ok(cookie);
  assert.equal(await hasVisibleTitle(`${publicPath}?design=new`, title, "editor", cookie), true);
  assert.equal(await hasVisibleTitle(`${publicPath}?design=new`, title, undefined, cookie), false);
  assert.equal((await request(`${path}&locale=en`, "administrator", "PATCH", { photoTitles: [...rows, { image: rows[0].image, title: "Duplicate" }], _status: "published" })).status, 400);
  assert.equal((await request(`${path}&locale=en`, "administrator", "PATCH", { photoTitles: [{ ...rows[0], title: "x".repeat(121) }], _status: "published" })).status, 400);
  await successful(await request(`${path}&locale=ja&draft=true`, "editor", "PATCH", { photoTitles: [{ ...rows[0], title: translatedTitle }], _status: "draft" }));
  assert.equal((await successful(await request(`${path}&locale=en&draft=true`, "editor"))).photoTitles[0].title, title);
  await successful(await request(`${path}&locale=en`, "administrator", "PATCH", { _status: "published" }));
  assert.equal((await successful(await request(`${path}&locale=en`))).photoTitles[0].title, title);
  assert.equal((await successful(await request(`${path}&locale=ja`))).photoTitles[0].title, translatedTitle);
  for (const design of ["current", "new"]) {
    assert.equal(await hasVisibleTitle(`${publicPath}?design=${design}`, title), true);
    assert.equal(await hasVisibleTitle(`/ja${publicPath}?design=${design}`, translatedTitle), true);
    assert.equal(await hasVisibleTitle(`/ja${publicPath}?design=${design}`, title), false);
  }
  await successful(await request(`${path}&locale=ja`, "administrator", "PATCH", { photoTitles: [{ ...rows[0], title: "" }], _status: "published" }));
  assert.equal(await hasVisibleTitle(`/ja${publicPath}?design=new`, translatedTitle), false);
  assert.equal(await hasVisibleTitle(`${publicPath}?design=new`, title), true);
  console.log("Photo titles: HTTP save, private drafts/preview, denied anonymous/editor release, duplicate/length validation, bilingual publication, blank translation, unchanged photos and both designs passed.");
} finally {
  if (propertyId !== undefined) await successful(await request(`/api/properties/${propertyId}?locale=en&depth=0`, "administrator", "PATCH", { photoTitles: [], _status: "published" }));
  for (const id of users.toReversed()) await payload.delete({ collection: "users", id, overrideAccess: true });
  await payload.destroy();
}
