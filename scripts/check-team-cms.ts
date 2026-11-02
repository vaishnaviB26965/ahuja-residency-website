/** Local integration check: editor → authenticated CMS API → guest pages → removal. */
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { getPayload } from "payload";
import config from "../src/payload.config";

const database = new URL(process.env.DATABASE_URL ?? "");
const origin = new URL(process.argv[2] ?? "http://localhost:3000");
const production = process.argv[3] === "production";
if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN || process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" || !["localhost", "127.0.0.1"].includes(database.hostname) || database.port !== "5433" || database.pathname !== "/ahuja_residences" || !["localhost", "127.0.0.1"].includes(origin.hostname) || origin.protocol !== "http:") {
  throw new Error("This check requires the opted-in local Docker fixture and a loopback app server.");
}
const payload = await getPayload({ config });
const users: number[] = [];
let memberId: number | undefined;
let adminToken: string | undefined;

async function request(path: string, token?: string, method = "GET", data?: unknown, extraCookie = "") {
  const url = new URL(path, origin);
  if (url.pathname.startsWith("/api/team-members") && !url.searchParams.has("locale")) url.searchParams.set("locale", "en");
  return fetch(url, {
    method, redirect: "manual",
    headers: {
      "Content-Type": "application/json", Origin: origin.origin,
      ...(token ? { Cookie: `payload-token=${token}${extraCookie ? `; ${extraCookie}` : ""}` } : {}),
    },
    ...(data ? { body: JSON.stringify(data) } : {}),
  });
}

try {
  const owner = (await payload.find({ collection: "users", depth: 0, limit: 1, where: { role: { equals: "administrator" } } })).docs[0];
  assert.ok(owner, "A local administrator is required.");
  const access = { user: owner, overrideAccess: false, context: { disableRevalidate: true } } as const;
  const existing = (await payload.find({ collection: "team-members", limit: 1, depth: 0 })).docs[0];
  const portrait = existing?.portrait;
  assert.equal(typeof portrait, "number", "Import the existing profiles before running this check.");
  assert.equal("importSource" in await request(`/api/team-members/${existing.id}`).then((r) => r.json()), false, "Import provenance must not be public.");
  const tokens: Record<string, string> = {};
  for (const role of ["administrator", "editor"] as const) {
    const email = `team-check-${randomUUID()}@example.invalid`;
    const password = randomUUID() + randomUUID();
    const user = await payload.create({ collection: "users", ...access, data: { email, password, role } });
    users.push(user.id);
    const login = await request("/api/users/login", undefined, "POST", { email, password });
    assert.equal(login.status, 200);
    tokens[role] = (await login.json()).token;
    assert.ok(tokens[role]);
  }
  adminToken = tokens.administrator;
  const name = `Team Review ${randomUUID().slice(0, 8)}`;
  const draftName = `${name} draft change`;
  const japaneseName = `日本語 ${name}`;
  const profile = { name, role: "Operations", portrait, section: "board", sortOrder: 0, showOnPartner: true, biography: "A local integration-check biography.", _status: "draft" };
  assert.equal((await request("/api/team-members", undefined, "POST", profile)).status, 403);
  const created = await request("/api/team-members?draft=true", tokens.editor, "POST", profile);
  assert.equal(created.status, 201, await created.clone().text());
  memberId = (await created.json()).doc.id;
  const memberPath = `/api/team-members/${memberId}`;
  assert.equal((await request(memberPath)).status, 404, "Anonymous visitors must not read a draft.");
  assert.equal((await request("/api/preview?path=%2Four-team%2F")).status, 403);
  assert.equal((await request(memberPath, tokens.editor, "PATCH", { _status: "published" })).status, 403);
  for (const prefix of ["", "/ja"]) {
    for (const path of ["/our-team/", "/about-us/?design=current", "/partner-with-us/"]) {
      assert.equal((await request(`${prefix}${path}`)).status, 200);
    }
  }
  assert.equal((await request(memberPath, adminToken, "PATCH", { ...profile, _status: "published", linkedin: "javascript:alert(1)" })).status, 400);
  const published = await request(memberPath, adminToken, "PATCH", { ...profile, _status: "published" });
  assert.equal(published.status, 200, await published.clone().text());
  const stored = await payload.findByID({ collection: "team-members", id: memberId!, locale: "en", depth: 1 });
  assert.equal(stored.name, name, "The English name must be persisted before guest rendering.");
  assert.equal(stored._status, "published");
  const publicRecord = await request(`${memberPath}?locale=en`);
  assert.equal(publicRecord.status, 200);
  assert.equal((await publicRecord.json()).name, name);

  const team = await request("/our-team/");
  assert.equal(team.status, 200);
  const teamHtml = await team.text();
  assert.ok(teamHtml.includes(name));
  assert.equal(teamHtml.match(/about-new-board-grid[\s\S]*?<h3>([^<]+)<\/h3>/)?.[1], name, "Display order must place the new profile first.");
  const japaneseTeam = await request("/ja/our-team/");
  assert.equal(japaneseTeam.status, 200);
  assert.equal((await japaneseTeam.text()).includes(name), false, "Japanese must not fall back to English.");
  const translated = await request(`${memberPath}?locale=ja`, adminToken, "PATCH", { name: japaneseName, role: "運営", _status: "published" });
  assert.equal(translated.status, 200, await translated.clone().text());
  for (const [prefix, expected] of [["", name], ["/ja", japaneseName]]) {
    for (const path of ["/our-team/", "/about-us/?design=current", "/partner-with-us/"]) {
      const response = await request(`${prefix}${path}`);
      assert.equal(response.status, 200);
      assert.ok((await response.text()).includes(expected), `${prefix}${path} must show the published profile.`);
    }
  }
  const changedDraft = await request(`${memberPath}?draft=true&locale=en`, tokens.editor, "PATCH", { name: draftName, _status: "draft" });
  assert.equal(changedDraft.status, 200, await changedDraft.clone().text());
  assert.equal((await request("/our-team/").then((r) => r.text())).includes(draftName), false);
  const preview = await request("/api/preview?path=%2Four-team%2F", tokens.editor);
  assert.equal(preview.status, 307);
  const bypass = preview.headers.getSetCookie().find((cookie) => cookie.startsWith("__prerender_bypass="))?.split(";")[0];
  assert.ok(bypass, "Authenticated preview must set Draft Mode.");
  assert.equal((await request("/our-team/", tokens.editor, "GET", undefined, bypass).then((r) => r.text())).includes(draftName), !production, "Draft preview must respect the deployment boundary.");
  assert.equal((await request(memberPath, tokens.editor, "PATCH", { _status: "draft" })).status, 403, "Editors cannot unpublish a public profile.");
  const unpublished = await request(memberPath, adminToken, "PATCH", { _status: "draft" });
  assert.equal(unpublished.status, 200, await unpublished.clone().text());
  assert.equal((await payload.findByID({ collection: "team-members", id: memberId!, locale: "en" }))._status, "draft");
  assert.equal((await request(memberPath)).status, 404);
  for (const prefix of ["", "/ja"]) {
    for (const path of ["/our-team/", "/about-us/?design=current", "/partner-with-us/"]) {
      const response = await request(`${prefix}${path}`);
      assert.equal(response.status, 200);
      assert.equal((await response.text()).includes(name), false, `${prefix}${path} must remove the unpublished profile.`);
    }
  }
  assert.equal((await request(memberPath, adminToken, "PATCH", { ...profile, _status: "published" })).status, 200);
  for (const [prefix, expected] of [["", name], ["/ja", japaneseName]]) {
    for (const path of ["/our-team/", "/about-us/?design=current", "/partner-with-us/"]) {
      assert.ok((await request(`${prefix}${path}`).then((r) => r.text())).includes(expected), "Republishing must restore the localized profile.");
    }
  }
  console.log(`Team editor creation, validation, publication, ordering, EN/JA rendering, ${production ? "Production cache/preview boundary" : "authenticated draft preview"}, removal and republication pass across all consumers.`);
} finally {
  try {
    if (memberId) {
      let deleted = false;
      try {
        deleted = Boolean(adminToken && (await request(`/api/team-members/${memberId}`, adminToken, "DELETE")).ok);
      } catch {
        // The local API can still clean fixtures up when the app server fails.
      }
      if (!deleted) await payload.delete({ collection: "team-members", id: memberId, context: { disableRevalidate: true } });
    }
  } finally {
    try {
      for (const id of users) await payload.delete({ collection: "users", id, context: { disableRevalidate: true } });
    } finally {
      await payload.destroy();
    }
  }
}
