import { workerAuthorized } from "@/enquiries/runtime";
import { enquiryResponse } from "@/enquiries/submission";
import { checkSalesforceConnection, salesforceConnectionEnabled } from "@/enquiries/salesforce-connection";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function GET(request: Request) {
  const environment = process.env.VERCEL_ENV === "production" ? "production" : "preview";
  if (!salesforceConnectionEnabled(process.env, environment)) return enquiryResponse({ error: "not-found" }, 404);
  if (!workerAuthorized(request, process.env.SALESFORCE_CHECK_SECRET ?? process.env.CRON_SECRET ?? "")) {
    return enquiryResponse({ error: "unauthorized" }, 401);
  }
  const result = await checkSalesforceConnection({
    environment,
    includeMappingMetadata: new URL(request.url).searchParams.get("details") === "mappings",
  });
  return enquiryResponse(result, result.ready ? 200 : 503);
}
