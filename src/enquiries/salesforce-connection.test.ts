import assert from "node:assert/strict";
import test from "node:test";
import type { ConnectTokenResponse } from "@vercel/connect";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";
import { checkSalesforceConnection, getVerifiedSalesforceToken } from "./salesforce-connection.ts";
import { SALESFORCE_STAGING } from "./salesforce-contract.ts";
import schema from "./salesforce-schema.json" with { type: "json" };

const now = () => Date.parse("2026-10-24T12:00:00Z");
const env = { VERCEL_ENV: "preview", VERCEL_PROJECT_ID: GOOGLE_SHEETS_PROJECT.vercelProjectId };
const claims = { iss: "https://oidc.vercel.com/akshaypatelys-projects", aud: "https://vercel.com/akshaypatelys-projects",
  owner_id: GOOGLE_SHEETS_PROJECT.vercelTeamId, project_id: GOOGLE_SHEETS_PROJECT.vercelProjectId,
  environment: "preview", sub: "owner:akshaypatelys-projects:project:ahuja-residences-website:environment:preview",
  exp: now() / 1000 + 300 };
const jwt = (value: unknown) => `synthetic.${Buffer.from(JSON.stringify(value)).toString("base64url")}.synthetic`;
const credential: ConnectTokenResponse = { token: "synthetic-provider-token", expiresAt: now() + 300_000,
  connector: { id: SALESFORCE_STAGING.connectorId, uid: SALESFORCE_STAGING.connector, type: "salesforce" },
  installationId: SALESFORCE_STAGING.orgId, tenantId: SALESFORCE_STAGING.orgId, externalSubject: SALESFORCE_STAGING.userId };
const identity = { asserted_user: true, active: true, organization_id: SALESFORCE_STAGING.orgId,
  user_id: SALESFORCE_STAGING.userId, username: SALESFORCE_STAGING.username, email: "unused-private@example.invalid" };
const lead = { name: "Lead", createable: true,
  recordTypeInfos: Object.values(SALESFORCE_STAGING.recordTypes).map(recordTypeId => ({ recordTypeId, active: true, available: true })),
  fields: ["LastName", "Company", "Email", "Phone", "Duration__c", "Event_Date__c",
    "Check_in_Date__c", "Check_out_Date__c"].map(name => ({ name, type: "string", length: name === "Company" ? 255 : 80,
    nillable: true, defaultedOnCreate: false, createable: true })),
};
const downstream = { name: "Lead__c", fields: [
  { name: "Full_Name__c", type: "string", length: 40, createable: true },
  { name: "Name", type: "string", length: 80, createable: true },
  { name: "Company__c", type: "string", length: 50, createable: true },
] };
const deps = { env, now, oidcToken: async () => jwt(claims), acquireToken: async () => credential };
const replies = () => [Response.json(identity), Response.json([{ version: "65.0" }, { version: "68.0" }]),
  Response.json(lead), Response.json(downstream)];

test("sender credentials are withheld unless identity and complete mapping metadata pass", async () => {
  await assert.rejects(getVerifiedSalesforceToken({ ...deps, env: { ...env, VERCEL_ENV: "production" },
    acquireToken: async () => { assert.fail("No Production credential"); } }), /identity or mapping/);
  const responses = replies();
  await assert.rejects(getVerifiedSalesforceToken({ ...deps, http: (async () =>
    responses.length ? responses.shift()! : Response.json({ picklistFieldValues: {} })) as typeof fetch }), /identity or mapping/);
  for (const environment of ["preview", "production"] as const) {
  const complete = [Response.json(identity), Response.json([{ version: "68.0" }]), Response.json({ ...lead,
    fields: Object.entries(schema.fields).map(([name, field]) => ({ name, ...field, nillable: !field.required, defaultedOnCreate: false })) }),
    Response.json({ name: "Lead__c", fields: Object.entries({ Full_Name__c: 40, Name: 80, Company__c: 50,
      Comments__c: 32000, Mobile__c: 40, Location__c: 80 }).map(([name, length]) => ({ name, length })) })];
  assert.equal(await getVerifiedSalesforceToken({ ...deps, environment,
    env: { ...env, VERCEL_ENV: environment, ENQUIRY_SALESFORCE_ENABLED: environment === "production" ? "production" : "" },
    oidcToken: async () => jwt({ ...claims, environment, sub: claims.sub.replace(/preview$/, environment) }), http: (async (url) => {
    if (complete.length) return complete.shift()!;
    const group = String(url).endsWith(SALESFORCE_STAGING.recordTypes.apartment) ? "apartment" : "hotel";
    return Response.json({ picklistFieldValues: Object.fromEntries(Object.entries(schema.picklists[group]).map(([name, values]) =>
      [name, { controllerValues: {}, values: values.map(value => ({ value, validFor: [] })) }])) });
  }) as typeof fetch }), credential.token);
  }
});

test("Production preflight requires its explicit gate and matching Production OIDC claims", async () => {
  const production = { ...env, VERCEL_ENV: "production", ENQUIRY_SALESFORCE_ENABLED: "production" };
  for (const current of [{ ...production, ENQUIRY_SALESFORCE_ENABLED: "" }, production]) {
    const result = await checkSalesforceConnection({ ...deps, environment: "production", env: current,
      acquireToken: async () => { assert.fail("Do not acquire a token for missing Production scope or Preview claims"); } });
    assert.equal(result.ready, false);
    assert.equal(result.phase, current.ENQUIRY_SALESFORCE_ENABLED ? "identity" : "environment");
  }
});

test("Preview check binds both identities and performs only the four fixed read-only requests", async () => {
  const responses = replies();
  const paths: string[] = [];
  const result = await checkSalesforceConnection({ ...deps,
    acquireToken: async (connector, params, options) => {
      assert.equal(connector, SALESFORCE_STAGING.connector);
      assert.deepEqual(params, { subject: { type: "app" }, installationId: SALESFORCE_STAGING.orgId, scopes: ["api"] });
      assert.deepEqual(options, { vercelToken: jwt(claims), forceRefresh: true });
      return credential;
    },
    http: (async (url, init) => {
      const target = new URL(url as URL);
      assert.equal(target.origin, SALESFORCE_STAGING.instance);
      assert.equal(init?.method, "GET");
      assert.equal(init?.body, undefined);
      assert.equal(init?.redirect, "error");
      assert.equal(init?.cache, "no-store");
      assert.ok(init?.signal);
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer synthetic-provider-token");
      paths.push(target.pathname);
      return responses.shift()!;
    }) as typeof fetch,
  });
  assert.deepEqual(paths, [`/id/${SALESFORCE_STAGING.orgId}/${SALESFORCE_STAGING.userId}`,
    "/services/data/", "/services/data/v68.0/sobjects/Lead/describe", "/services/data/v68.0/sobjects/Lead__c/describe"]);
  assert.equal(result.ready, true);
  assert.equal(result.leadDeliveryEnabled, false);
  assert.ok("downstreamFields" in result);
  assert.equal(result.apiVersion, "v68.0");
  assert.deepEqual(result.recordTypes, { apartment: true, hotel: true });
  assert.equal(result.fields?.find(field => field.name === "Company")?.length, 255);
  assert.equal(result.downstreamFields?.find(field => field.name === "Full_Name__c")?.length, 40);
  assert.equal(result.downstreamFields?.find(field => field.name === "Company__c")?.length, 50);
  assert.deepEqual(result.downstreamFields.map(({ name, length }) => ({ name, length })), [
    { name: "Full_Name__c", length: 40 }, { name: "Name", length: 80 }, { name: "Company__c", length: 50 },
  ]);
  assert.doesNotMatch(JSON.stringify(result), /synthetic-provider-token|unused-private|005OW|00Df/);
});

test("Production, Development, missing environment and another project never request credentials", async () => {
  for (const current of [{ ...env, VERCEL_ENV: "production" }, { ...env, VERCEL_ENV: "development" },
    { ...env, VERCEL_PROJECT_ID: "another-project" }, {}]) {
    const result = await checkSalesforceConnection({ ...deps, env: current,
      oidcToken: async () => { assert.fail("must not acquire credentials"); } });
    assert.deepEqual(result, { ready: false, mode: "read-only", leadDeliveryEnabled: false, phase: "environment" });
  }
});

test("mapping inspection reads only fixed record-type picklist metadata and selected field definitions", async () => {
  const responses = replies();
  const paths: string[] = [];
  const result = await checkSalesforceConnection({ ...deps, includeMappingMetadata: true,
    http: (async (url, init) => {
      const path = new URL(url as URL).pathname;
      paths.push(path);
      assert.equal(init?.method, "GET");
      assert.equal(init?.body, undefined);
      if (responses.length) return responses.shift()!;
      return Response.json({ picklistFieldValues: {
        Duration__c: { controllerValues: {}, values: [{ value: "1 Month", label: "1 Month", validFor: [] }] },
        Unrelated_Private_Field__c: { values: [{ value: "unused-private" }] },
      } });
    }) as typeof fetch });
  assert.equal(result.ready, false, "Incomplete mapping metadata must not authorize a future write");
  assert.deepEqual(paths.slice(4).sort(), Object.values(SALESFORCE_STAGING.recordTypes).map(id =>
    `/services/data/v68.0/ui-api/object-info/Lead/picklist-values/${id}`).sort());
  assert.ok("mapping" in result);
  assert.doesNotMatch(JSON.stringify(result), /Unrelated_Private|unused-private/);
});

test("wrong or expired Vercel assertions never reach Connect or Salesforce", async () => {
  for (const changed of [{ iss: "https://example.invalid" }, { aud: "another-audience" }, { owner_id: "another-team" },
    { project_id: "another-project" }, { environment: "production" }, { environment: "development" },
    { sub: "another-subject" }, { exp: now() / 1000 }, { exp: "later" }]) {
    const result = await checkSalesforceConnection({ ...deps, oidcToken: async () => jwt({ ...claims, ...changed }),
      acquireToken: async () => { assert.fail("must not request a provider token"); } });
    assert.equal(result.phase, "identity");
    assert.equal(result.ready, false);
  }
  const result = await checkSalesforceConnection({ ...deps, oidcToken: async () => "private-malformed-assertion" });
  assert.equal(result.phase, "identity");
});

test("tokens for a different connector, org, account or expiry never reach Salesforce", async () => {
  for (const changed of [{ tenantId: "another-org" }, { installationId: undefined }, { externalSubject: "another-user" },
    { connector: { ...credential.connector, uid: "salesforce/another" } },
    { connector: { ...credential.connector, id: "scl_other" } },
    { connector: { ...credential.connector, type: "another-provider" } }, { token: "" }, { expiresAt: now() }]) {
    const result = await checkSalesforceConnection({ ...deps, acquireToken: async () => ({ ...credential, ...changed }),
      http: (async () => { assert.fail("must not call Salesforce"); }) as typeof fetch });
    assert.equal(result.phase, "token-binding");
    assert.equal(result.ready, false);
  }
});

test("Salesforce must assert the approved active identity before any Lead metadata read", async () => {
  for (const changed of [{ asserted_user: false }, { active: false }, { user_id: "another-user" },
    { organization_id: "another-org" }, { username: "another@example.invalid" }]) {
    let calls = 0;
    const result = await checkSalesforceConnection({ ...deps,
      http: (async () => { calls++; return Response.json({ ...identity, ...changed }); }) as typeof fetch });
    assert.equal(calls, 1);
    assert.equal(result.phase, "salesforce-identity");
    assert.equal(result.ready, false);
  }
});

test("missing mapped fields or unavailable record types fail readiness without revealing unrelated metadata", async () => {
  for (const metadata of [{ ...lead, fields: [] },
    { ...lead, recordTypeInfos: lead.recordTypeInfos.map(record => ({ ...record, available: false })) }]) {
    const responses = [Response.json(identity), Response.json([{ version: "68.0" }]), Response.json(metadata)];
    const result = await checkSalesforceConnection({ ...deps, http: (async () => responses.shift()!) as typeof fetch });
    assert.equal(result.ready, false);
    assert.equal(result.leadDeliveryEnabled, false);
  }
});

test("malformed version metadata cannot redirect the authenticated check or select another API path", async () => {
  for (const versions of [null, {}, [], [{ version: "../../query?q=private" }], [{ version: "https://example.invalid" }]]) {
    const responses = [Response.json(identity), Response.json(versions)];
    let calls = 0;
    const result = await checkSalesforceConnection({ ...deps, http: (async () => {
      calls++;
      assert.ok(responses.length, "must not make a third request");
      return responses.shift()!;
    }) as typeof fetch });
    assert.equal(calls, 2);
    assert.equal(result.phase, "api-versions");
    assert.equal(result.ready, false);
  }
});

test("missing downstream fields fail readiness without requesting any lead record", async () => {
  const responses = replies();
  responses[3] = Response.json({ name: "Lead__c", fields: [] });
  const result = await checkSalesforceConnection({ ...deps, http: (async () => responses.shift()!) as typeof fetch });
  assert.equal(result.ready, false);
  assert.ok("downstreamFields" in result);
  assert.ok(result.downstreamFields?.every(field => !field.available));
  assert.equal(result.leadDeliveryEnabled, false);
});

test("provider and broker failures expose only the check phase and safe HTTP status", async () => {
  const failed = await checkSalesforceConnection({ ...deps,
    acquireToken: async () => { throw new Error("private-broker-token-and-response"); } });
  assert.deepEqual(failed, { ready: false, mode: "read-only", leadDeliveryEnabled: false, phase: "authentication" });
  for (const response of [new Response("private-body", { status: 401 }), new Response("private-invalid-json")]) {
    const result = await checkSalesforceConnection({ ...deps, http: (async () => response) as typeof fetch });
    assert.equal(result.phase, "salesforce-identity");
    assert.equal(result.ready, false);
    assert.doesNotMatch(JSON.stringify(result), /private|token|response/i);
  }
});
