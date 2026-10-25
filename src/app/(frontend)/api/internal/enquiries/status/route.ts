import { workerAuthorized, getEnquiryHealth } from "@/enquiries/runtime";
import { enquiryResponse } from "@/enquiries/submission";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!workerAuthorized(request)) return enquiryResponse({ error: "unauthorized" }, 401);
  try {
    const result = await getEnquiryHealth();
    return enquiryResponse(result, result.ready ? 200 : 503);
  } catch { return enquiryResponse({ error: "unavailable" }, 503); }
}
