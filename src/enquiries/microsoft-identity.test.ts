import assert from "node:assert/strict";
import test from "node:test";
import { getMicrosoftStagingMailAccessToken, MICROSOFT_STAGING_MAIL } from "./microsoft-identity.ts";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";

const now = () => new Date("2026-10-20T12:00:00Z").getTime();
const claims = { iss: "https://oidc.vercel.com/akshaypatelys-projects", aud: "api://AzureADTokenExchange",
  owner_id: GOOGLE_SHEETS_PROJECT.vercelTeamId, project_id: GOOGLE_SHEETS_PROJECT.vercelProjectId,
  environment: "preview", sub: "owner:akshaypatelys-projects:project:ahuja-residences-website:environment:preview",
  exp: now() / 1000 + 300 };
const jwt = (payload: unknown) => `synthetic.${Buffer.from(JSON.stringify(payload)).toString("base64url")}.synthetic`;

test("Microsoft authentication exchanges only the approved Vercel Preview identity without a client secret", async () => {
  const assertion = jwt(claims);
  const token = await getMicrosoftStagingMailAccessToken({ now,
    oidcToken: async (options) => {
      assert.deepEqual(options, { audience: "api://AzureADTokenExchange",
        team: GOOGLE_SHEETS_PROJECT.vercelTeamId, project: GOOGLE_SHEETS_PROJECT.vercelProjectId });
      return assertion;
    },
    http: (async (url, init) => {
      assert.equal(String(url), `https://login.microsoftonline.com/${MICROSOFT_STAGING_MAIL.tenantId}/oauth2/v2.0/token`);
      assert.equal(init?.redirect, "error");
      assert.equal(init?.cache, "no-store");
      assert.deepEqual(Object.fromEntries(new URLSearchParams(String(init?.body))), {
        client_id: MICROSOFT_STAGING_MAIL.clientId, grant_type: "client_credentials",
        scope: "https://graph.microsoft.com/.default",
        client_assertion_type: "urn:ietf:params:oauth:client-assertion-type:jwt-bearer", client_assertion: assertion,
      });
      return Response.json({ access_token: "synthetic-access-token", token_type: "Bearer", expires_in: 3600 });
    }) as typeof fetch,
  });
  assert.equal(token, "synthetic-access-token");
});

test("wrong project, issuer, audience, subject, environment and stale assertions never reach Microsoft", async () => {
  let requests = 0;
  for (const changed of [{ iss: "https://example.invalid" }, { aud: "https://vercel.com/akshaypatelys-projects" },
    { owner_id: "another-team" }, { project_id: "another-project" }, { sub: "another-subject" },
    { environment: "production" }, { environment: "development" }, { exp: now() / 1000 }, { exp: "later" }]) {
    await assert.rejects(getMicrosoftStagingMailAccessToken({ now, oidcToken: async () => jwt({ ...claims, ...changed }),
      http: (async () => { requests++; throw new Error("Must not call"); }) as typeof fetch }),
    { message: "Microsoft staging mail authentication failed" });
  }
  assert.equal(requests, 0);
});

test("authentication failures and malformed receipts expose no assertions or provider details", async () => {
  const oidcToken = async () => jwt(claims);
  for (const reply of [new Response("private rejection body", { status: 401 }), new Response("private invalid JSON"),
    Response.json({ access_token: "", token_type: "Bearer", expires_in: 3600 }),
    Response.json({ access_token: "private-token", token_type: "Other", expires_in: 3600 }),
    Response.json({ access_token: "private-token", token_type: "Bearer", expires_in: 10 })]) {
    await assert.rejects(getMicrosoftStagingMailAccessToken({ now, oidcToken,
      http: (async () => reply) as typeof fetch }), { message: "Microsoft staging mail authentication failed" });
  }
  await assert.rejects(getMicrosoftStagingMailAccessToken({ now, oidcToken: async () => {
    throw new Error("private identity details");
  } }), { message: "Microsoft staging mail authentication failed" });
  await assert.rejects(getMicrosoftStagingMailAccessToken({ now, oidcToken, http: (async () => {
    throw new Error("private network details");
  }) as typeof fetch }), { message: "Microsoft staging mail authentication failed" });
});
