import { acceptEnquiryRequest, enquiryResponse } from "@/enquiries/submission";
import { getEnquiryRuntime } from "@/enquiries/runtime";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

export async function GET() {
  try {
    const runtime = await getEnquiryRuntime();
    return enquiryResponse({ enabled: true, syntheticOnly: runtime.syntheticOnly, noticeVersion: runtime.noticeVersion, recoveryReady: runtime.recoveryReady });
  } catch { return enquiryResponse({ enabled: false, syntheticOnly: true, recoveryReady: false }); }
}

export async function POST(request: Request) {
  try { return await acceptEnquiryRequest(request, await getEnquiryRuntime()); }
  catch {
    console.error("enquiry_acceptance_inactive_or_unavailable");
    return enquiryResponse({ error: "unavailable" }, 503);
  }
}
