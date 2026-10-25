import type { Pool } from "pg";
import { getMicrosoftMailBrokerToken, MICROSOFT_STAGING_SENDER } from "./microsoft-mail.ts";
import { ProviderRequestError,sendMicrosoftMail } from "./provider-clients.ts";

const subjectPrefixes={test:"[STAGING TEST] Ahuja cloud enquiry alerts",
  failure:"[STAGING FAILURE] Ahuja enquiry delivery needs attention",
  recovery:"[STAGING RECOVERED] Ahuja enquiry delivery is healthy"};
type Alert={event_id:string;claim_id:string;kind:keyof typeof subjectPrefixes;
  payload:Omit<Parameters<typeof sendMicrosoftMail>[0],"accessToken">};

/** Each SQL claim commits before the non-idempotent send. Uncertain sends stay held. */
export async function dispatchMicrosoftStagingAlerts(pool:Pick<Pool,"query">,
  {http=fetch,acquireToken=()=>getMicrosoftMailBrokerToken(pool)}:
  {http?:typeof fetch;acquireToken?:()=>Promise<string>}={}){
  const token=await acquireToken();
  let accepted=0;let held=0;let deferred=0;
  for(let count=0;count<4;count++){
    const claimed=await pool.query("SELECT * FROM enquiry_mail.claim_staging_alert()");
    if(claimed.rows.length===0)break;
    if(claimed.rows.length!==1)throw new Error("Unexpected staging alert claims");
    const alert=claimed.rows[0]as Alert;
    let outcome="unknown";let retrySeconds=60;
    try{
      const expectedTo=alert.kind==="test"?["akshaypatel.y@gmail.com",MICROSOFT_STAGING_SENDER]:[MICROSOFT_STAGING_SENDER];
      const payload=alert.payload;
      if(!/^[0-9a-f-]{36}$/.test(alert.event_id)||!/^[0-9a-f-]{36}$/.test(alert.claim_id)||
        !Object.hasOwn(subjectPrefixes,alert.kind)||payload?.sender!==MICROSOFT_STAGING_SENDER||
        JSON.stringify(payload.to)!==JSON.stringify(expectedTo)||payload.cc?.length!==0||payload.replyTo?.length!==0||
        payload.subject!==`${subjectPrefixes[alert.kind]} — ${alert.event_id}`||typeof payload.text!=="string"||!payload.text.trim()){
        throw new Error("Unapproved staging alert envelope");
      }
      await sendMicrosoftMail({...payload,accessToken:token},http);
      outcome="accepted";
    }catch(error){
      if(error instanceof ProviderRequestError&&error.outcome==="rejected"){
        outcome=error.retryable?"retry":"rejected";
        retrySeconds=Math.min(86400,Math.max(60,Math.ceil((error.retryAfterMs??60000)/1000)));
      }
    }
    await pool.query("SELECT enquiry_mail.finish_staging_alert($1::uuid,$2::uuid,$3,$4)",
      [alert.event_id,alert.claim_id,outcome,retrySeconds]);
    if(outcome==="accepted")accepted++;else if(outcome==="retry")deferred++;else held++;
  }
  return{accepted,held,deferred};
}
