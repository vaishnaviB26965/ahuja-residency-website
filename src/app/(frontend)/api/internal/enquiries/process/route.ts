import { workerAuthorized, runEnquiryWorker } from "@/enquiries/runtime";
import { enquiryResponse } from "@/enquiries/submission";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

export async function GET(request: Request) {
  if (!workerAuthorized(request)) return enquiryResponse({ error: "unauthorized" }, 401);
  try {
    const result = await runEnquiryWorker();
    return enquiryResponse(result, result.ready ? 200 : 503);
  }
  catch {
    console.error("enquiry_worker_unavailable");
    return enquiryResponse({ error: "unavailable" }, 503);
  }
}
