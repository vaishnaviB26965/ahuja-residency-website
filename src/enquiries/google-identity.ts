import { getVercelOidcToken } from "@vercel/oidc";
import { ExternalAccountClient, type IdentityPoolClientOptions } from "google-auth-library";

export type SheetsEnvironment = "production" | "preview" | "development";

/** Fixed trust coordinates: never accept credential URLs or identities from a form. */
export const GOOGLE_SHEETS_PROJECT = {
  id: "ahuja-website-leads",
  number: "235288499709",
  pool: "vercel-ahuja",
  provider: "vercel",
  vercelTeam: "akshaypatelys-projects",
  vercelTeamId: "team_IaA7ejPKM9WPiBGuWZQhmGe7",
  vercelProject: "ahuja-residences-website",
  vercelProjectId: "prj_dipBp6ca5io9uyoUsXosZ8mKfvkN",
} as const;

export function getSheetsEnvironment(value: string | undefined): SheetsEnvironment {
  if (value === "production" || value === "preview" || value === "development") return value;
  throw new Error("Google Sheets environment must be explicitly selected");
}

export function googleSheetsCredentialOptions(
  environment: SheetsEnvironment,
  oidcToken: typeof getVercelOidcToken = getVercelOidcToken,
): IdentityPoolClientOptions {
  getSheetsEnvironment(environment);
  const project = GOOGLE_SHEETS_PROJECT;
  const resource = `//iam.googleapis.com/projects/${project.number}/locations/global/workloadIdentityPools/${project.pool}/providers/${project.provider}`;
  const oidcAudience = `https:${resource}`;
  const account = environment === "production" ? "ahuja-sheets-prod" : "ahuja-sheets-test";
  return {
    type: "external_account",
    audience: resource,
    subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
    token_url: "https://sts.googleapis.com/v1/token",
    service_account_impersonation_url: `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${account}@${project.id}.iam.gserviceaccount.com:generateAccessToken`,
    service_account_impersonation: { token_lifetime_seconds: 900 },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    transporterOptions: { timeout: 15_000, retry: false, maxRedirects: 0 },
    subject_token_supplier: {
      getSubjectToken: async () => {
        const token = await oidcToken({
          audience: oidcAudience, team: project.vercelTeamId, project: project.vercelProjectId,
        });
        // This is a routing guard, not signature verification. Google's STS
        // verifies the issuer/signature/audience and the provider condition.
        try {
          const claims = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
          if (claims.iss !== `https://oidc.vercel.com/${project.vercelTeam}` ||
            claims.aud !== oidcAudience || claims.owner_id !== project.vercelTeamId ||
            claims.project_id !== project.vercelProjectId || claims.environment !== environment ||
            claims.sub !== `owner:${project.vercelTeam}:project:${project.vercelProject}:environment:${environment}`) {
            throw new Error("Different identity");
          }
        } catch { throw new Error("Vercel identity does not match the Google Sheets environment"); }
        return token;
      },
    },
  };
}

/** Server/worker only. Identity creation and IAM/file grants must precede use. */
export async function getGoogleSheetsAccessToken(environment: SheetsEnvironment): Promise<string> {
  try {
    const client = ExternalAccountClient.fromJSON(googleSheetsCredentialOptions(environment));
    if (!client) throw new Error("Missing federation client");
    const { token } = await client.getAccessToken();
    if (!token) throw new Error("Missing access token");
    return token;
  } catch {
    // Auth errors can contain tokens, HTTP headers or credential configuration.
    throw new Error("Google Sheets authentication failed");
  }
}
