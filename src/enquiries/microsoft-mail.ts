import type { Pool } from "pg";
import { createHash } from "node:crypto";
import { hostedEnquiryConnectionOptions } from "./database-access.ts";

export const MICROSOFT_STAGING_SENDER = "reservations@ahujaresidency.com";

/** Use only the selected environment's worker; never expose Vault ownership. */
export function microsoftMailBrokerConnection(value: string, ca?: string, environment: "preview" | "production" = "preview") {
  if (environment !== "preview" && environment !== "production") throw new Error("Invalid mail environment");
  const url = new URL(value);
  const suffix = environment === "production" ? "prod" : "test";
  const pooler = url.hostname.endsWith(".pooler.supabase.com") &&
    decodeURIComponent(url.username) === `ahuja_enquiry_worker_${suffix}.oeomkitthcqjrhywpiay`;
  const direct = url.hostname === "db.oeomkitthcqjrhywpiay.supabase.co" &&
    decodeURIComponent(url.username) === `ahuja_enquiry_worker_${suffix}`;
  if ((!pooler && !direct) || !["postgres:","postgresql:"].includes(url.protocol) ||
    url.pathname !== `/ahuja_enquiries_${suffix}` || !url.password || url.hash) {
    throw new Error("Microsoft mail requires the approved environment worker identity");
  }
  url.pathname = "/postgres";
  return hostedEnquiryConnectionOptions(url.href, ca);
}

const approvedScopes=new Set(["profile","openid","email","offline_access","Mail.Send","https://graph.microsoft.com/Mail.Send"]);
function scopesAllowed(value: unknown) {
  if(typeof value!=="string")return false;
  const scopes=value.split(/\s+/);
  return scopes.every(scope=>approvedScopes.has(scope)) &&
    scopes.some(scope=>scope==="Mail.Send"||scope==="https://graph.microsoft.com/Mail.Send");
}
function opaqueToken(value: unknown):value is string {
  return typeof value==="string"&&value.length>=32&&value.length<=16_384;
}

/** Refresh tokens transit only encrypted DB/HTTPS connections and stay in server memory. */
export async function getMicrosoftMailBrokerToken(pool: Pick<Pool,"query">,
  {now=Date.now,http=fetch}:{now?:()=>number;http?:typeof fetch}={}) {
  try {
    const result = await pool.query("SELECT enquiry_mail.staging_connection() AS credential");
    const row = result.rows[0]?.credential;
    if (result.rows.length !== 1 || !row || row.sender !== MICROSOFT_STAGING_SENDER ||
      !opaqueToken(row.access_token) || !opaqueToken(row.refresh_token) || !scopesAllowed(row.scope) ||
      !Number.isSafeInteger(row.expires_at) || row.expires_at<0 || row.expires_at>now()/1000+86400) {
      throw new Error("Unexpected mail authorization");
    }
    if(row.expires_at>now()/1000+300)return row.access_token as string;
    const response=await http("https://login.microsoftonline.com/debc1cc4-2229-41dd-aa80-5d34e864c58d/oauth2/v2.0/token",{
      method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(15_000),
      headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({client_id:"ed773343-ca50-4379-ab4c-ab20e8baef2d",grant_type:"refresh_token",
        scope:"https://graph.microsoft.com/Mail.Send offline_access",refresh_token:row.refresh_token}),
    });
    if(!response.ok)throw new Error("Renewal rejected");
    const body=await response.json();
    if(body?.token_type!=="Bearer"||!opaqueToken(body.access_token)||!opaqueToken(body.refresh_token)||
      !Number.isSafeInteger(body.expires_in)||body.expires_in<60||body.expires_in>86_400||!scopesAllowed(body.scope)){
      throw new Error("Unexpected renewal");
    }
    const saved=await pool.query("SELECT enquiry_mail.save_staging_connection($1,$2::jsonb)",[
      createHash("sha256").update(row.refresh_token).digest("hex"),JSON.stringify({
        access_token:body.access_token,refresh_token:body.refresh_token,scope:body.scope,
        expires_at:Math.floor(now()/1000)+body.expires_in,sender:MICROSOFT_STAGING_SENDER,
      }),
    ]);
    if(typeof saved.rows[0]?.save_staging_connection!=="boolean")throw new Error("Renewal storage not confirmed");
    return body.access_token as string;
  } catch {
    throw new Error("Microsoft staging authorization requires attention");
  }
}
