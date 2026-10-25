import { ProviderRequestError } from "./provider-clients.ts";
import { getTrackerDestination } from "./tracker-destinations.ts";

type Tracker = ReturnType<typeof getTrackerDestination>;
type Range = { sheetId: number; startRowIndex?: number; endRowIndex: number; startColumnIndex?: number; endColumnIndex: number };
type TrackerState = { tableId: string; range: Range };

/** Reject altered or cross-environment destinations before any network request. */
function validateTarget(target: Tracker) {
  const candidates = [getTrackerDestination("production", target.kind), getTrackerDestination("preview", target.kind)];
  if (!candidates.some((candidate) => candidate.spreadsheetId === target.spreadsheetId &&
    candidate.sheetId === target.sheetId && candidate.tableId === target.tableId &&
    candidate.title === target.title && JSON.stringify(candidate.headers) === JSON.stringify(target.headers))) {
    throw new ProviderRequestError("Unrecognized Google tracker destination", "rejected");
  }
}

async function readJson(url: URL, accessToken: string, http: typeof fetch) {
  try {
    const response = await http(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      throw new ProviderRequestError(`Google tracker read failed (${response.status})`, "rejected",
        response.status === 429 || response.status >= 500 ? 60_000 : undefined);
    }
    return await response.json();
  } catch (error) {
    if (error instanceof ProviderRequestError) throw error;
    // A read cannot have appended a lead, so retrying it is safe.
    throw new ProviderRequestError("Google tracker read unavailable", "rejected", 60_000);
  }
}

export async function verifyGoogleTracker(
  target: Tracker, accessToken: string, http: typeof fetch = fetch,
): Promise<TrackerState> {
  validateTarget(target);
  const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${target.spreadsheetId}`);
  url.searchParams.set("ranges", `'${target.title.replaceAll("'", "''")}'!1:1`);
  url.searchParams.set("includeGridData", "true");
  url.searchParams.set("fields", "spreadsheetId,sheets(properties(sheetId,title),tables(tableId,range),data(rowData(values(userEnteredValue))))");
  const data = await readJson(url, accessToken, http);
  const sheet = Array.isArray(data?.sheets)
    ? data.sheets.find((value: { properties?: { sheetId?: number } }) => value?.properties?.sheetId === target.sheetId) : undefined;
  const cells = sheet?.data?.[0]?.rowData?.[0]?.values;
  const headers = Array.isArray(cells) ? cells.map(
    (cell: { userEnteredValue?: { stringValue?: string } }) => cell?.userEnteredValue?.stringValue ?? "",
  ) : undefined;
  const table = Array.isArray(sheet?.tables)
    ? sheet.tables.find((value: { tableId?: string }) => String(value?.tableId) === target.tableId) : undefined;
  if (data?.spreadsheetId !== target.spreadsheetId || sheet?.properties?.title !== target.title ||
    !Array.isArray(headers) || target.headers.some((header, index) => headers[index] !== header) ||
    headers.slice(target.headers.length).some((header: string) => header !== "") ||
    !table?.range || table.range.sheetId !== target.sheetId ||
    (table.range.startRowIndex ?? 0) !== 0 || (table.range.startColumnIndex ?? 0) !== 0 ||
    table.range.endColumnIndex !== target.headers.length || !Number.isInteger(table.range.endRowIndex) || table.range.endRowIndex < 2) {
    throw new ProviderRequestError("Google tracker layout differs from the approved schema", "rejected");
  }
  return { tableId: target.tableId, range: table.range };
}

/**
 * Idempotent maintenance, separate from non-idempotent lead append. Serialize
 * dispatch/maintenance per workbook in the durable worker. Never resend a lead
 * when this fails. Only source references (column A) are read for coverage.
 */
export async function synchronizeGoogleTrackerTable(
  target: Tracker, accessToken: string, http: typeof fetch = fetch,
) {
  const current = await verifyGoogleTracker(target, accessToken, http);
  const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${target.spreadsheetId}/values/${encodeURIComponent(`'${target.title.replaceAll("'", "''")}'!A2:A`)}`);
  const refs = await readJson(url, accessToken, http);
  if (!Array.isArray(refs.values) || refs.values.some((row: unknown) => !Array.isArray(row))) {
    throw new Error("Google tracker references unavailable");
  }
  const endRowIndex = Math.max(2, refs.values.length + 1, current.range.endRowIndex);
  if (endRowIndex === current.range.endRowIndex) return;
  const response = await http(`https://sheets.googleapis.com/v4/spreadsheets/${target.spreadsheetId}:batchUpdate`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ requests: [
      { updateTable: { table: { tableId: target.tableId, range: { ...current.range, endRowIndex } }, fields: "range" } },
      { repeatCell: {
        range: { sheetId: target.sheetId, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: target.headers.length },
        cell: { userEnteredFormat: { backgroundColor: { red: 0.93, green: 0.93, blue: 0.93 }, textFormat: { foregroundColor: { red: 0.12, green: 0.12, blue: 0.12 } } } },
        fields: "userEnteredFormat.backgroundColor,userEnteredFormat.textFormat.foregroundColor",
      } },
    ] }),
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error("Google tracker table maintenance unavailable");
}

/** Reconciliation evidence only: callers must decide what an uncertain write means. */
export async function findGoogleTrackerReference(
  target: Tracker, reference: string, accessToken: string, http: typeof fetch = fetch,
): Promise<number[]> {
  if (!/^[a-zA-Z0-9_-]{8,100}$/.test(reference)) throw new Error("Invalid enquiry reference");
  await verifyGoogleTracker(target, accessToken, http);
  const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${target.spreadsheetId}/values/${encodeURIComponent(`'${target.title.replaceAll("'", "''")}'!A2:A`)}`);
  const data = await readJson(url, accessToken, http);
  if (data.values !== undefined && !Array.isArray(data.values)) throw new Error("Google tracker references unavailable");
  return (data.values ?? []).flatMap((row: unknown, index: number) =>
    Array.isArray(row) && row[0] === reference ? [index + 2] : []);
}
