/** Run against a populated, disposable local CMS: real HTTP saves, previews and publication. */
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { getPayload } from "payload";
import config from "../src/payload.config";

const database = new URL(process.env.DATABASE_URL ?? "");
const origin = new URL(process.env.CMS_CHECK_ORIGIN ?? process.argv[2] ?? "http://localhost:3000");
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" || !["localhost", "127.0.0.1", "[::1]"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences" || !["localhost", "127.0.0.1"].includes(origin.hostname) || origin.protocol !== "http:") {
  throw new Error("Use only the opted-in isolated loopback CMS fixture.");
}
const payload = await getPayload({ config });
const users: number[] = [];
const tokens: Record<string, string> = {};
const marker = `Editorial check ${randomUUID()}`;

async function request(path: string, role?: string, method = "GET", data?: unknown, previewCookie?: string) {
  const cookie = [role ? `payload-token=${tokens[role]}` : "", previewCookie].filter(Boolean).join("; ");
  return fetch(new URL(path, origin), {
    method, redirect: "manual",
    headers: { "Content-Type": "application/json", Origin: origin.origin, ...(cookie ? { Cookie: cookie } : {}) },
    ...(data ? { body: JSON.stringify(data) } : {}),
  });
}
async function successful(response: Response) {
  assert.ok(response.ok, `${response.status}: ${await response.clone().text()}`);
  return response.json();
}

try {
  for (const role of ["administrator", "editor"] as const) {
    const email = `cms-check-${randomUUID()}@example.invalid`;
    const password = randomUUID() + randomUUID();
    const user = await payload.create({ collection: "users", overrideAccess: true, data: { email, password, role } });
    users.push(user.id);
    tokens[role] = (await successful(await request("/api/users/login", undefined, "POST", { email, password }))).token;
  }
  for (const collection of ["cities", "amenities", "faqs", "testimonials", "team-members", "properties", "posts", "pages", "venues", "web-stories"]) {
    const field = ["faqs"].includes(collection) ? "question" : ["testimonials"].includes(collection) ? "author" : ["posts", "pages", "web-stories"].includes(collection) ? "title" : "name";
    const list = await successful(await request(`/api/${collection}?locale=en&depth=0&limit=1&where[_status][equals]=published`, "administrator"));
    assert.ok(list.docs[0], `${collection} needs a published local fixture.`);
    const original = list.docs[0];
    const path = `/api/${collection}/${original.id}?locale=en&depth=0`;
    try {
      await successful(await request(`${path}&draft=true`, "editor", "PATCH", { [field]: marker, _status: "draft" }));
      assert.equal((await successful(await request(`${path}&draft=true`, "editor")))[field], marker);
      assert.equal((await successful(await request(path)))[field], original[field], `${collection}: draft must remain private.`);
      assert.equal((await request(path, "editor", "PATCH", { [field]: marker, _status: "published" })).status, 403);
      await successful(await request(path, "administrator", "PATCH", { [field]: marker, _status: "published" }));
      assert.equal((await successful(await request(path)))[field], marker, `${collection}: published value must reach the public API.`);
      if (collection === "web-stories") {
        const media = await successful(await request("/api/media?depth=0&limit=2&where[width][less_than]=640", "administrator"));
        const invalidReplacement = media.docs.find((item: { id: number }) => item.id !== original.posterImage);
        assert.ok(invalidReplacement);
        assert.equal((await request(path, "administrator", "PATCH", { posterImage: invalidReplacement.id, _status: "published" })).status, 400, "A newly selected invalid poster must still be rejected.");
        await successful(await request(path, "administrator", "PATCH", { _status: "draft" }));
        assert.equal((await request(path)).status, 404);
        await successful(await request(path, "administrator", "PATCH", { _status: "published" }));
      }
    } finally {
      await successful(await request(path, "administrator", "PATCH", { [field]: original[field], _status: "published" }));
    }
    console.log(`${collection}: editor draft, isolation, denied editor publication, administrator publication and restore passed.`);
  }

  const homePath = "/api/globals/homepage?locale=en&depth=0";
  const originalHome = await successful(await request(homePath, "administrator"));
  const japaneseHome = await successful(await request("/api/globals/homepage?locale=ja&depth=0", "administrator"));
  const changedHero = { ...originalHome.hero, slides: [{ ...originalHome.hero.slides[0], title: marker, image: originalHome.stayTypes.items[0].image }] };
  let bypass: string | undefined;
  try {
    assert.equal((await request(homePath, undefined, "POST", { hero: changedHero, _status: "published" })).status, 403);
    assert.equal((await request("/api/preview?path=%2F%3Fdesign%3Dnew")).status, 403);
    await successful(await request(`${homePath}&draft=true`, "editor", "POST", { hero: changedHero, _status: "draft" }));
    assert.equal((await request("/?design=new").then(r => r.text())).includes(marker), false);
    const preview = await request("/api/preview?path=%2F%3Fdesign%3Dnew", "editor");
    assert.equal(preview.status, 307);
    assert.equal(preview.headers.get("location"), "/?design=new", "Preview must preserve the browser origin and its login cookie.");
    bypass = preview.headers.getSetCookie().find(cookie => cookie.startsWith("__prerender_bypass="))?.split(";")[0];
    assert.ok(bypass);
    assert.ok((await request("/?design=new", "editor", "GET", undefined, bypass).then(r => r.text())).includes(marker), "Authenticated preview must show the saved homepage draft.");
    assert.equal((await request("/?design=new", undefined, "GET", undefined, bypass).then(r => r.text())).includes(marker), false, "Draft Mode alone must never authorize a draft read.");
    const exit = await request("/api/preview/exit", "editor");
    assert.equal(exit.headers.get("location"), "/");
    assert.equal((await request(homePath, "editor", "POST", { hero: changedHero, _status: "published" })).status, 403);
    await successful(await request(homePath, "administrator", "POST", { hero: changedHero, _status: "published" }));
    const html = await request("/?design=new").then(r => r.text());
    assert.ok(html.includes(marker), "Published heading must reach the guest homepage.");
    const populatedHome = await successful(await request("/api/globals/homepage?locale=en&depth=1", "administrator"));
    const imageUrl = populatedHome.hero.slides[0].image.url;
    assert.ok(html.includes(encodeURIComponent(imageUrl)), "Published banner image must reach the guest homepage.");
    assert.equal((await request("/ja/?design=new").then(r => r.text())).includes(marker), false);
    const publishedJapanese = await successful(await request("/api/globals/homepage?locale=ja&depth=0", "administrator"));
    assert.equal(publishedJapanese.hero.slides[0].title, japaneseHome.hero.slides[0].title, "Publishing English copy must preserve Japanese copy.");
    assert.equal(publishedJapanese.hero.slides[0].image, changedHero.slides[0].image, "Image relationships are shared across languages.");
    assert.equal((await request(homePath, "administrator", "POST", { faqs: { ...originalHome.faqs, phoneNumber: "javascript:alert(1)" }, _status: "published" })).status, 400);
    await successful(await request(`${homePath}&draft=true`, "editor", "POST", { hero: { ...changedHero, slides: [{ ...changedHero.slides[0], title: `${marker} private` }] }, _status: "draft" }));
    await successful(await request(homePath, "administrator", "POST", { _status: "draft" }));
    const unpublished = await request("/?design=new");
    assert.equal(unpublished.status, 404, "An unpublished homepage must not expose its draft.");
    assert.equal((await unpublished.text()).includes(`${marker} private`), false);
  } finally {
    await successful(await request(homePath, "administrator", "POST", { ...originalHome, _status: "published" }));
  }
  console.log("Homepage: text/image save, private draft, signed-in preview, anonymous isolation, publication, Japanese independence, validation and restore passed.");

  const settingsPath = "/api/globals/site-settings?locale=en&depth=0";
  const settings = await successful(await request(settingsPath, "administrator"));
  try {
    const changes = { footerSummary: marker, address: marker, legalNotice: marker, defaultTitle: marker, defaultDescription: marker, email: "cms-check@example.invalid", phones: [{ label: marker, number: "+910000000000" }], primaryLogo: originalHome.stayTypes.items[0].image, footerLogo: originalHome.stayTypes.items[1].image, socialProfiles: [{ platform: "linkedin", url: "https://www.linkedin.com/company/example/" }], _status: "draft" };
    await successful(await request(`${settingsPath}&draft=true`, "editor", "POST", changes));
    assert.equal((await request("/?design=new").then(r => r.text())).includes(marker), false);
    assert.ok((await request("/?design=new", "editor", "GET", undefined, bypass).then(r => r.text())).includes(marker));
    await successful(await request(settingsPath, "administrator", "POST", { ...changes, _status: "published" }));
    for (const path of ["/", "/?design=new", "/our-gallery/"]) {
      const html = await request(path).then(r => r.text());
      assert.ok(html.includes(marker), `${path}: published shared settings must render.`);
      assert.ok(html.includes("mailto:cms-check@example.invalid"));
      assert.ok(html.includes("https://www.linkedin.com/company/example/"));
    }
    const home = await request("/?design=new").then(r => r.text());
    assert.ok(home.includes(`<title>${marker}</title>`), "Homepage default SEO title must be editable.");
    assert.ok(home.includes("tel:+910000000000"));
  } finally {
    await successful(await request(settingsPath, "administrator", "POST", { ...settings, _status: "published" }));
  }
  console.log("Site settings: shared copy, logos, phone, email, social links and SEO save/preview/publish/restore passed.");
} finally {
  for (const id of users) await payload.delete({ collection: "users", id, overrideAccess: true });
  await payload.destroy();
}
