import type { EnquiryKind } from "./enquiry.ts";

/** Normalizes existing UI names; server validation remains authoritative. */
export function enquiryFields(kind: EnquiryKind, fields: Record<string, string>, version?: "company-housing-v1") {
  const result: Record<string, string> = { ...fields, kind };
  delete result.noticeAcknowledged;
  delete result.venueKey;
  if (kind === "apartment") { result.checkIn = fields.moveIn; delete result.moveIn; }
  if (kind === "contact") { result.service = fields.queryType; delete result.queryType; }
  if (version) {
    result.version = version;
    result.fullName = fields["full-name"];
    result.email = fields["email-id"];
    delete result["full-name"];
    delete result["email-id"];
  }
  return result;
}
