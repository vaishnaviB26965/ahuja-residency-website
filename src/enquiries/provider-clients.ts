type Http = typeof fetch;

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

  const response = await http(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${input.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: [input.values] }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Google Sheets append failed (${response.status})`);
  const result: unknown = await response.json();
  if (!isObject(result) || !isObject(result.updates) || result.updates.updatedRows !== 1 ||
    typeof result.updates.updatedRange !== "string" || !result.updates.updatedRange) {
    throw new Error("Google Sheets did not confirm one appended row");
  }
  return { updatedRange: result.updates.updatedRange };
}

export async function createSalesforceLead(
  input: {
    accessToken: string;
    apiVersion: string;
    instanceUrl: string;
    fields: Record<string, string | number>;
  },
  http: Http = fetch,
) {
  if (!/^v\d{2}\.0$/.test(input.apiVersion)) throw new Error("Invalid Salesforce API version");
  const base = new URL(input.instanceUrl);
  if (base.protocol !== "https:" || base.username || base.password || base.search || base.hash) {
    throw new Error("Invalid Salesforce instance URL");
  }
  const url = new URL(`/services/data/${input.apiVersion}/sobjects/Lead/`, base);
  const response = await http(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${input.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input.fields),
    cache: "no-store",
  });
  if (response.status !== 201) throw new Error(`Salesforce Lead create failed (${response.status})`);
  const result: unknown = await response.json();
  if (!isObject(result) || typeof result.id !== "string" || !result.id) {
    throw new Error("Salesforce did not return a Lead ID");
  }
  return { leadId: result.id };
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
  const response = await http(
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
    },
  );
  if (response.status !== 202) throw new Error(`Microsoft Graph sendMail failed (${response.status})`);
}

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}
