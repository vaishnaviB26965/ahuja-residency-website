import { getEnquirySalesforceReconciliation, workerAuthorized } from "@/enquiries/runtime";
import { enquiryResponse } from "@/enquiries/submission";
import { salesforceConnectionEnabled } from "@/enquiries/salesforce-connection";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function GET(request: Request) {
  if (!salesforceConnectionEnabled(process.env, "production")) return enquiryResponse({ error: "not-found" }, 404);
  if (!workerAuthorized(request)) return enquiryResponse({ error: "unauthorized" }, 401);
  const reference = new URL(request.url).searchParams.get("reference") ?? "";
  if (!/^[a-zA-Z0-9_-]{8,100}$/.test(reference)) return enquiryResponse({ error: "invalid-reference" }, 400);
  try {
    const result = await getEnquirySalesforceReconciliation(reference);
    return enquiryResponse(result, result.status === "unavailable" ? 503 : 200);
  } catch {
    return enquiryResponse({ status: "unavailable", automaticRetryAllowed: false }, 503);
  }
}
