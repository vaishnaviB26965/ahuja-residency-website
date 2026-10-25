import { runStagingAlertWorker,workerAuthorized } from "@/enquiries/runtime";
import { enquiryResponse } from "@/enquiries/submission";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=300;

export async function POST(request:Request){
  if(!workerAuthorized(request))return enquiryResponse({error:"unauthorized"},401);
  try{return enquiryResponse(await runStagingAlertWorker());}
  catch{return enquiryResponse({error:"unavailable"},503);}
}
