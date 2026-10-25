import { getVercelOidcToken } from "@vercel/oidc";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";

/** Created and approved for this website's protected Preview only. */
export const MICROSOFT_STAGING_MAIL = {
  tenantId: "debc1cc4-2229-41dd-aa80-5d34e864c58d",
  clientId: "ed773343-ca50-4379-ab4c-ab20e8baef2d",
  sender: "reservations@ahujaresidency.com",
  audience: "api://AzureADTokenExchange",
} as const;

/** Keyless authentication only; Exchange mailbox authorization is a separate gate. */
export async function getMicrosoftStagingMailAccessToken({
  oidcToken = getVercelOidcToken, http = fetch, now = Date.now,
}: {
  oidcToken?: typeof getVercelOidcToken;
  http?: typeof fetch;
  now?: () => number;
} = {}): Promise<string> {
  try {
    const project = GOOGLE_SHEETS_PROJECT;
    const app = MICROSOFT_STAGING_MAIL;
    const assertion = await oidcToken({ audience: app.audience,
      team: project.vercelTeamId, project: project.vercelProjectId });
    const parts = assertion.split(".");
    if (parts.length !== 3) throw new Error("Invalid assertion");
    const claims = JSON.parse(Buffer.from(parts[1], "base64url").toString());
    // Routing guard only. Entra verifies the signature and exact saved trust.
    if (!claims || claims.iss !== `https://oidc.vercel.com/${project.vercelTeam}` ||
      claims.aud !== app.audience || claims.owner_id !== project.vercelTeamId ||
      claims.project_id !== project.vercelProjectId || claims.environment !== "preview" ||
      claims.sub !== `owner:${project.vercelTeam}:project:${project.vercelProject}:environment:preview` ||
      typeof claims.exp !== "number" || !Number.isFinite(claims.exp) || claims.exp <= now() / 1000 + 30) {
      throw new Error("Different identity");
    }
    const response = await http(`https://login.microsoftonline.com/${app.tenantId}/oauth2/v2.0/token`, {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15_000),
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: app.clientId, grant_type: "client_credentials",
        scope: "https://graph.microsoft.com/.default",
        client_assertion_type: "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
        client_assertion: assertion }),
    });
    if (!response.ok) throw new Error("Token exchange rejected");
    const result: unknown = await response.json();
    if (!result || typeof result !== "object" || !("access_token" in result) ||
      typeof result.access_token !== "string" || !result.access_token.trim() ||
      !("token_type" in result) || result.token_type !== "Bearer" ||
      !("expires_in" in result) || typeof result.expires_in !== "number" ||
      !Number.isFinite(result.expires_in) || result.expires_in <= 30) {
      throw new Error("Missing short-lived token");
    }
    return result.access_token;
  } catch {
    // Provider errors can include assertions, credentials or response headers.
    throw new Error("Microsoft staging mail authentication failed");
  }
}
