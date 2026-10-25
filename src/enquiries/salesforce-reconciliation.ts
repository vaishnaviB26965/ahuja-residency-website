import { assertSalesforceLeadDraft, type SalesforceLeadDraft } from "./salesforce-mapping.ts";
import { SALESFORCE_STAGING } from "./salesforce-contract.ts";

/** Read-only resolution evidence. No result ever authorizes another create. */
export type SalesforceReconciliation = (
  | { status: "matched"; leadId: string; converted: boolean }
  | { status: "not-found" | "ambiguous" | "changed" | "removed" | "unavailable" }
) & { automaticRetryAllowed: false };

/**
 * For a future authorized operator, using the saved immutable draft. Description
 * is not a unique/filterable key: narrow candidates, then require the complete
 * reference/fingerprint/summary match. Never match/merge on guest email alone.
 * This helper is not attached to a route, worker, cron or production token path.
 */
export async function reconcileSalesforceLead(
  draft: SalesforceLeadDraft, accessToken: string, http: typeof fetch = fetch, now = Date.now(),
): Promise<SalesforceReconciliation> {
  assertSalesforceLeadDraft(draft);
  const held = { automaticRetryAllowed: false } as const;
  const submitted = Date.parse(draft.submittedAt);
  if (!accessToken.trim() || !Number.isFinite(now) || now < submitted) return { ...held, status: "unavailable" };
  const escape = (value: string) => value.replaceAll("\\", "\\\\").replaceAll("'", "\\'");
  const selector = typeof draft.fields.Email === "string" ? "Email" : "LastName";
  const query = `SELECT Id,Description,RecordTypeId,IsConverted,IsDeleted FROM Lead WHERE ` +
    `${selector}='${escape(String(draft.fields[selector]))}' AND RecordTypeId='${draft.fields.RecordTypeId}' ` +
    `AND CreatedDate>=${new Date(submitted - 300_000).toISOString()} AND CreatedDate<=${new Date(now).toISOString()} LIMIT 201`;
  const url = new URL(`/services/data/${SALESFORCE_STAGING.apiVersion}/queryAll/`, SALESFORCE_STAGING.instance);
  url.searchParams.set("q", query);
  try {
    const response = await http(url, { method: "GET", cache: "no-store", redirect: "error",
      signal: AbortSignal.timeout(15_000), headers: { Accept: "application/json", Authorization: `Bearer ${accessToken}` } });
    if (!response.ok) return { ...held, status: "unavailable" };
    const result: unknown = await response.json();
    if (!object(result) || result.done !== true || !Array.isArray(result.records) ||
      !Number.isInteger(result.totalSize) || result.totalSize !== result.records.length) return { ...held, status: "unavailable" };
    if (result.records.length >= 201) return { ...held, status: "ambiguous" };
    const referencePrefix = `Ahuja website enquiry v1\nReference: ${draft.reference}\n`;
    const matches = result.records.filter(record => object(record) && typeof record.Description === "string" &&
      record.Description.startsWith(referencePrefix));
    if (!matches.length) return { ...held, status: "not-found" };
    if (matches.length !== 1) return { ...held, status: "ambiguous" };
    const record = matches[0] as Record<string, unknown>;
    if (record.Description !== draft.fields.Description || record.RecordTypeId !== draft.fields.RecordTypeId ||
      typeof record.Id !== "string" || !/^00Q[A-Za-z0-9]{12}(?:[A-Za-z0-9]{3})?$/.test(record.Id) ||
      typeof record.IsDeleted !== "boolean" || typeof record.IsConverted !== "boolean") return { ...held, status: "changed" };
    if (record.IsDeleted) return { ...held, status: "removed" };
    return { ...held, status: "matched", leadId: record.Id, converted: record.IsConverted };
  } catch { return { ...held, status: "unavailable" }; }
}

function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
