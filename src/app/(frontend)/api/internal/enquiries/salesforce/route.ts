import { workerAuthorized } from "@/enquiries/runtime";
import { enquiryResponse } from "@/enquiries/submission";
import { checkSalesforceStagingConnection, salesforceStagingEnabled } from "@/enquiries/salesforce-connection";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function GET(request: Request) {
  if (!salesforceStagingEnabled(process.env)) return enquiryResponse({ error: "not-found" }, 404);
  if (!workerAuthorized(request, process.env.SALESFORCE_CHECK_SECRET ?? "")) {
    return enquiryResponse({ error: "unauthorized" }, 401);
  }
  const result = await checkSalesforceStagingConnection({
    includeMappingMetadata: new URL(request.url).searchParams.get("details") === "mappings",
  });
  return enquiryResponse(result, result.ready ? 200 : 503);
}
