import { assertSalesforceLeadDraft, type SalesforceLeadDraft } from "./salesforce-mapping.ts";

type Http = typeof fetch;
const salesforceRejectionCodes = ["CANNOT_EXECUTE_FLOW_TRIGGER", "FIELD_CUSTOM_VALIDATION_EXCEPTION",
  "REQUIRED_FIELD_MISSING", "INVALID_FIELD_FOR_INSERT_UPDATE", "INVALID_OR_NULL_FOR_RESTRICTED_PICKLIST",
  "INVALID_SESSION_ID", "INACTIVE_OWNER_OR_USER", "INSUFFICIENT_ACCESS_ON_CROSS_REFERENCE_ENTITY",
  "REQUEST_LIMIT_EXCEEDED"] as const;
export type ProviderRejectionReason = "salesforce-duplicate" | typeof salesforceRejectionCodes[number];

export class ProviderRequestError extends Error {
  readonly outcome: "rejected" | "unknown";
  readonly retryable: boolean;
  readonly retryAfterMs?: number;
  readonly reason?: ProviderRejectionReason;

  constructor(message: string, outcome: "rejected" | "unknown", retryAfterMs?: number, reason?: ProviderRejectionReason) {
    super(message);
    this.outcome = outcome;
    this.retryable = retryAfterMs !== undefined;
    this.retryAfterMs = retryAfterMs;
    this.reason = reason;
  }
}

// A timeout or malformed success may follow a completed non-idempotent write.
// Do not automatically repeat those requests: reconcile with the provider first.
async function transport(http: Http, url: string | URL, init: RequestInit, label: string) {
  try {
    return await http(url, {
      ...init,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new ProviderRequestError(`${label} outcome unknown`, "unknown");
  }
}

async function request(http: Http, url: string | URL, init: RequestInit, label: string) {
  const response = await transport(http, url, init, label);
  if (!response.ok) {
    const rejected = response.status >= 400 && response.status < 500 && response.status !== 408;
    throw new ProviderRequestError(
      `${label} failed (${response.status})`,
      rejected ? "rejected" : "unknown",
      response.status === 429 ? retryDelay(response.headers.get("retry-after")) : undefined,
    );
  }
  return response;
}

function retryDelay(value: string | null) {
  if (!value) return 60_000;
  const delay = /^\d+$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
  return Number.isSafeInteger(delay) ? Math.max(60_000, delay) : 60_000;
}

async function readReceipt(response: Response, message: string): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new ProviderRequestError(message, "unknown");
  }
}

/** Low-level transports only. Callers must supply approved tokens, routing and idempotency. */
export async function appendGoogleSheetRow(
  input: {
    accessToken: string;
    spreadsheetId: string;
    range: string;
    values: (string | number)[];
  },
  http: Http = fetch,
) {
  const url = new URL(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(input.spreadsheetId)}/values/${encodeURIComponent(input.range)}:append`,
  );
  url.searchParams.set("valueInputOption", "RAW");
  url.searchParams.set("insertDataOption", "INSERT_ROWS");

  const response = await request(http, url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${input.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [input.values] }),
    cache: "no-store",
  }, "Google Sheets append");
  const result = await readReceipt(response, "Google Sheets receipt unknown");
  if (!isObject(result) || !isObject(result.updates) || result.updates.updatedRows !== 1 ||
    typeof result.updates.updatedRange !== "string" || !result.updates.updatedRange) {
    throw new ProviderRequestError("Google Sheets did not confirm one appended row", "unknown");
  }
  return { updatedRange: result.updates.updatedRange };
}

export async function createSalesforceLead(
  input: {
    accessToken: string;
    draft: SalesforceLeadDraft;
  },
  http: Http = fetch,
) {
  assertSalesforceLeadDraft(input.draft);
  const url = salesforceLeadUrl(input.draft.instanceUrl, input.draft.apiVersion);
  const response = await transport(http, url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${input.accessToken}`,
      "Content-Type": "application/json",
      // A new enquiry from an existing contact is valid when CRM says Allow + Alert.
      // Salesforce Block rules still reject; the journal prevents replay of this enquiry.
      "Sforce-Duplicate-Rule-Header": "allowSave=true; includeRecordDetails=false; runAsCurrentUser=true",
    },
    body: JSON.stringify(input.draft.fields),
    cache: "no-store",
  }, "Salesforce Lead create");
  if (!response.ok) {
    // Inspect only stable error codes; never return duplicate record details/messages.
    let duplicate = false;
    let reason: ProviderRejectionReason | undefined;
    if (response.status >= 400 && response.status < 500) {
      try {
        const errors: unknown = await response.json();
        duplicate = Array.isArray(errors) && errors.some(error => isObject(error) &&
          (error.errorCode === "DUPLICATES_DETECTED" || error.errorCode === "DUPLICATE_VALUE"));
        const code = salesforceRejectionCodes.find(code => Array.isArray(errors) &&
          errors.some(error => isObject(error) && error.errorCode === code));
        if (code) reason = code;
      } catch { /* A malformed rejection still cannot authorize a retry. */ }
    }
    if (duplicate) throw new ProviderRequestError("Salesforce duplicate blocked", "rejected", undefined, "salesforce-duplicate");
    const rejected = response.status >= 400 && response.status < 500 && response.status !== 408;
    throw new ProviderRequestError(`Salesforce Lead create failed (${response.status})`, rejected ? "rejected" : "unknown",
      response.status === 429 ? retryDelay(response.headers.get("retry-after")) : undefined, reason);
  }
  if (response.status !== 201) throw new ProviderRequestError(`Salesforce Lead create failed (${response.status})`, "unknown");
  const result = await readReceipt(response, "Salesforce receipt unknown");
  if (!isObject(result) || result.success !== true || typeof result.id !== "string" || !/^00Q[A-Za-z0-9]{12}(?:[A-Za-z0-9]{3})?$/.test(result.id) ||
    (result.errors !== undefined && (!Array.isArray(result.errors) || result.errors.length !== 0))) {
    throw new ProviderRequestError("Salesforce did not confirm a Lead ID", "unknown");
  }
  return { leadId: result.id };
}

export function salesforceLeadUrl(instanceUrl: string, apiVersion: string) {
  if (!/^v\d{2}\.0$/.test(apiVersion)) throw new Error("Invalid Salesforce API version");
  const base = new URL(instanceUrl);
  if (base.protocol !== "https:" || base.username || base.password || base.search || base.hash ||
    base.port || base.pathname !== "/" || !base.hostname.endsWith(".salesforce.com")) {
    throw new Error("Invalid Salesforce instance URL");
  }
  return new URL(`/services/data/${apiVersion}/sobjects/Lead/`, base);
}

type Mail = {
  accessToken: string;
  sender: string;
  to: string[];
  cc?: string[];
  replyTo?: string[];
  subject: string;
  text: string;
};

/** A Graph 202 means accepted for processing, not delivered to an inbox. */
export async function sendMicrosoftMail(input: Mail, http: Http = fetch) {
  const recipients = (addresses: string[]) =>
    addresses.map((address) => ({ emailAddress: { address } }));
  const response = await request(http,
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(input.sender)}/sendMail`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${input.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: {
          subject: input.subject,
          body: { contentType: "Text", content: input.text },
          toRecipients: recipients(input.to),
          ccRecipients: recipients(input.cc ?? []),
          replyTo: recipients(input.replyTo ?? []),
        },
      }),
      cache: "no-store",
    }, "Microsoft Graph sendMail",
  );
  if (response.status !== 202) throw new ProviderRequestError(`Microsoft Graph sendMail failed (${response.status})`, "unknown");
  return { accepted: true as const };
}

/** The durable journal, not the provider's 24-hour key window, prevents replay. */
export async function sendResendMail(
  input: Omit<Mail, "accessToken"> & { apiKey: string; idempotencyKey: string },
  http: Http = fetch,
) {
  if (!/^[A-Za-z0-9_/-]{8,256}$/.test(input.idempotencyKey)) throw new Error("Invalid email idempotency key");
  const response = await request(http, "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${input.apiKey}`, "Content-Type": "application/json",
      "Idempotency-Key": input.idempotencyKey },
    body: JSON.stringify({ from: input.sender, to: input.to, cc: input.cc ?? [],
      reply_to: input.replyTo ?? [], subject: input.subject, text: input.text }),
  }, "Resend email");
  const result = await readReceipt(response, "Resend email receipt unknown");
  if (!isObject(result) || typeof result.id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(result.id)) {
    throw new ProviderRequestError("Resend did not confirm an email ID", "unknown");
  }
  return { emailId: result.id };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}
