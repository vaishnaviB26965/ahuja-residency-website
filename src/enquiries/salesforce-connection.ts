import { getVercelOidcToken } from "@vercel/oidc";
import { getTokenResponse, type ConnectTokenResponse } from "@vercel/connect";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";
import { SALESFORCE_STAGING, SALESFORCE_MAPPING_FIELDS } from "./salesforce-contract.ts";
import { salesforceMappingMetadataMatches } from "./salesforce-mapping.ts";

const fieldsToInspect = ["LastName", "Company", "Email", "Phone",
  "Duration__c", "Event_Date__c", "Check_in_Date__c", "Check_out_Date__c"] as const;
type Phase = "environment" | "identity" | "authentication" | "token-binding" |
  "salesforce-identity" | "api-versions" | "lead-metadata" | "downstream-metadata" | "mapping-metadata";

export function salesforceConnectionEnabled(env: Readonly<Record<string, string | undefined>>, environment: "preview" | "production" = "preview") {
  return env.VERCEL_ENV === environment && env.VERCEL_PROJECT_ID === GOOGLE_SHEETS_PROJECT.vercelProjectId &&
    (environment === "preview" || env.ENQUIRY_SALESFORCE_ENABLED === "production");
}

/** Server-side sender credential; the same complete identity/mapping preflight must pass. */
export async function getVerifiedSalesforceToken(
  options: Omit<NonNullable<Parameters<typeof checkSalesforceConnection>[0]>, "includeMappingMetadata"> = {},
) {
  let credential: ConnectTokenResponse | undefined;
  const acquireToken = options.acquireToken ?? getTokenResponse;
  const result = await checkSalesforceConnection({ ...options, includeMappingMetadata: true,
    acquireToken: async (...args) => {
      credential = await acquireToken(...args);
      return credential;
    },
  });
  if (!result.ready || !credential) throw new Error("Salesforce identity or mapping is unavailable");
  return credential.token;
}

function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function sameId(value: unknown, expected: string) {
  return value === expected || value === expected.slice(0, 15);
}

function inspectFields(fields: unknown[], names: readonly string[]) {
  return names.map(name => {
    const field = fields.find(value => object(value) && value.name === name);
    return { name, available: object(field),
      ...(object(field) ? {
        type: typeof field.type === "string" ? field.type : null,
        length: typeof field.length === "number" ? field.length : null,
        createable: field.createable === true, required: field.nillable === false && field.defaultedOnCreate === false,
        restrictedPicklist: field.restrictedPicklist === true,
      } : {}),
    };
  });
}

/** Manual read-only probe. Never returns credentials or queries/creates Lead records. */
export async function checkSalesforceConnection({
  env = process.env, oidcToken = getVercelOidcToken, acquireToken = getTokenResponse,
  http = fetch, now = Date.now, includeMappingMetadata = false, environment = "preview",
}: {
  env?: Readonly<Record<string, string | undefined>>;
  oidcToken?: typeof getVercelOidcToken;
  acquireToken?: typeof getTokenResponse;
  http?: typeof fetch;
  now?: () => number;
  includeMappingMetadata?: boolean;
  environment?: "preview" | "production";
} = {}) {
  let phase: Phase = "environment";
  let httpStatus: number | undefined;
  try {
    if (!salesforceConnectionEnabled(env, environment)) throw new Error("Inactive");
    const project = GOOGLE_SHEETS_PROJECT;
    const binding = SALESFORCE_STAGING;
    phase = "identity";
    const assertion = await oidcToken();
    const parts = assertion.split(".");
    if (parts.length !== 3) throw new Error("Invalid identity");
    const claims: unknown = JSON.parse(Buffer.from(parts[1], "base64url").toString());
    // Routing guard only; Vercel Connect verifies the signed assertion and project link.
    if (!object(claims) || claims.iss !== `https://oidc.vercel.com/${project.vercelTeam}` ||
      claims.aud !== `https://vercel.com/${project.vercelTeam}` ||
      claims.owner_id !== project.vercelTeamId || claims.project_id !== project.vercelProjectId ||
      claims.environment !== environment ||
      claims.sub !== `owner:${project.vercelTeam}:project:${project.vercelProject}:environment:${environment}` ||
      typeof claims.exp !== "number" || !Number.isFinite(claims.exp) || claims.exp <= now() / 1000 + 30) {
      throw new Error("Different identity");
    }
    phase = "authentication";
    const credential: ConnectTokenResponse = await acquireToken(binding.connector, {
      subject: { type: "app" }, installationId: binding.orgId, scopes: ["api"],
    }, { vercelToken: assertion, forceRefresh: true });
    phase = "token-binding";
    if (typeof credential.token !== "string" || !credential.token.trim() ||
      !Number.isFinite(credential.expiresAt) || credential.expiresAt <= now() + 30_000 ||
      credential.connector?.id !== binding.connectorId || credential.connector?.uid !== binding.connector ||
      credential.connector?.type !== "salesforce" || !sameId(credential.installationId, binding.orgId) ||
      !sameId(credential.tenantId, binding.orgId) || !sameId(credential.externalSubject, binding.userId)) {
      throw new Error("Different provider identity");
    }
    async function get(path: string): Promise<unknown> {
      const response = await http(new URL(path, binding.instance), {
        method: "GET", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15_000),
        headers: { Accept: "application/json", Authorization: `Bearer ${credential.token}` },
      });
      if (!response.ok) { httpStatus = response.status; throw new Error("Provider rejected check"); }
      return response.json();
    }
    phase = "salesforce-identity";
    const identity = await get(`/id/${binding.orgId}/${binding.userId}`);
    if (!object(identity) || identity.asserted_user !== true || identity.active !== true ||
      !sameId(identity.organization_id, binding.orgId) || !sameId(identity.user_id, binding.userId) ||
      typeof identity.username !== "string" || identity.username.toLowerCase() !== binding.username) {
      throw new Error("Different Salesforce identity");
    }
    phase = "api-versions";
    const versions = await get("/services/data/");
    if (!Array.isArray(versions)) throw new Error("Missing versions");
    const supported = versions.filter(object).map(item => item.version)
      .filter((value): value is string => typeof value === "string" && /^\d{2}\.0$/.test(value));
    const version = includeMappingMetadata ? binding.apiVersion.slice(1) : supported.sort((a, b) => Number(b) - Number(a))[0];
    if (!version || !supported.includes(version)) throw new Error("Missing supported version");
    phase = "lead-metadata";
    const lead = await get(`/services/data/v${version}/sobjects/Lead/describe`);
    if (!object(lead) || lead.name !== "Lead" || !Array.isArray(lead.fields) ||
      !Array.isArray(lead.recordTypeInfos)) throw new Error("Missing Lead metadata");
    const leadFields = lead.fields;
    const leadRecordTypes = lead.recordTypeInfos;
    const recordTypes = Object.fromEntries(Object.entries(binding.recordTypes).map(([name, id]) => {
      const record = leadRecordTypes.find((value: unknown) => object(value) && sameId(value.recordTypeId, id));
      return [name, object(record) && record.active === true && record.available === true];
    }));
    const fields = inspectFields(leadFields, fieldsToInspect);
    const summary = { mode: "read-only" as const, leadDeliveryEnabled: false as const, identityVerified: true,
      apiVersion: `v${version}`, leadCreateable: lead.createable === true, recordTypes, fields };
    if (!Object.values(recordTypes).every(Boolean) || !fields.every(field => field.available)) {
      return { ...summary, ready: false, phase: "lead-metadata" as const };
    }
    // The existing redirect copies Lead.LastName into Lead__c.Full_Name__c.
    // Check the downstream object's narrower bounds without writing that object.
    phase = "downstream-metadata";
    const downstream = await get(`/services/data/v${version}/sobjects/Lead__c/describe`);
    if (!object(downstream) || downstream.name !== "Lead__c" || !Array.isArray(downstream.fields)) {
      throw new Error("Missing downstream Lead metadata");
    }
    const downstreamFields = inspectFields(downstream.fields, ["Full_Name__c", "Name", "Company__c"]);
    if (includeMappingMetadata) {
      phase = "mapping-metadata";
      const recordTypePicklists = Object.fromEntries(await Promise.all(Object.entries(binding.recordTypes).map(async ([name, id]) => {
        const response = await get(`/services/data/v${version}/ui-api/object-info/Lead/picklist-values/${id}`);
        if (!object(response) || !object(response.picklistFieldValues)) throw new Error("Missing record-type choices");
        const choices = Object.fromEntries(Object.entries(response.picklistFieldValues)
          .filter(([field]) => (SALESFORCE_MAPPING_FIELDS as readonly string[]).includes(field))
          .map(([field, detail]) => {
            if (!object(detail) || !Array.isArray(detail.values)) throw new Error("Invalid choices");
            return [field, { controllerValues: detail.controllerValues,
              values: detail.values.filter(object).map(value => ({ value: value.value, label: value.label, validFor: value.validFor })) }];
          }));
        return [name, choices];
      })));
      const mapping = { leadCreateable: lead.createable === true,
          requiredFields: leadFields.filter(object).filter(field => field.createable === true &&
          field.nillable === false && field.defaultedOnCreate === false).map(field => String(field.name)),
          fields: inspectFields(leadFields, SALESFORCE_MAPPING_FIELDS),
          downstreamFields: inspectFields(downstream.fields, [...SALESFORCE_MAPPING_FIELDS, "Full_Name__c", "Name", "Company__c", "Comments__c", "Mobile__c"]),
          recordTypePicklists };
      const mappingVerified = salesforceMappingMetadataMatches(mapping);
      return { ...summary, ready: mappingVerified, phase: "complete" as const, downstreamFields, mappingVerified, mapping };
    }
    return { ...summary, ready: downstreamFields.every(field => field.available),
      phase: "complete" as const, downstreamFields };
  } catch {
    // Never include SDK/provider exceptions: they can contain credentials or private bodies.
    return { ready: false, mode: "read-only" as const, leadDeliveryEnabled: false as const,
      phase, ...(httpStatus === undefined ? {} : { httpStatus }) };
  }
}
