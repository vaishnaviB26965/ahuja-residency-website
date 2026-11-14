import test from "node:test";
import assert from "node:assert/strict";
import type { Pool } from "pg";
import { getMicrosoftMailBrokerToken, microsoftMailBrokerConnection } from "./microsoft-mail.ts";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { processEnquiryQueue } from "./worker.ts";
import type { PostgresEnquiryJournal } from "./journal.ts";
import type { DeliveryJournal, DeliveryClaim } from "./delivery.ts";

const worker = "postgresql://ahuja_enquiry_worker_test.oeomkitthcqjrhywpiay:fixture@aws-1-ap-south-1.pooler.supabase.com:6543/ahuja_enquiries_test?sslmode=verify-full";
test("mail broker reuses only the TEST worker and keeps certificate checks",()=>{
  const options=microsoftMailBrokerConnection(worker,"fixture-ca");
  assert.equal(new URL(options.connectionString).pathname,"/postgres");
  assert.deepEqual(options.ssl,{rejectUnauthorized:true,ca:"fixture-ca"});
  for(const value of [worker.replace("worker_test","worker_prod"),worker.replace("worker_test","accept_test"),
    worker.replace("oeomkitthcqjrhywpiay","other-project"),worker.replace("ahuja_enquiries_test","ahuja_enquiries_prod"),
    worker.replace("verify-full","require"),worker.replace(".pooler.supabase.com",".example.com"),worker+"&options=unsafe"]){
    assert.throws(()=>microsoftMailBrokerConnection(value));
  }
});

const reference="enq-microsoft-staging-test";
function stagingTask(){
  const task=buildEnquiryDeliveryPlan({kind:"contact",fullName:"TEST Microsoft Mail",email:"test@example.invalid",
    phone:"00123456789",service:"hotels",query:"Synthetic"},
  {reference,submittedAt:new Date("2026-10-20T07:00:00Z"),pageUrl:"https://example.invalid/contact-us/",locale:"en",campaign:{}},
  {sheets:null,salesforce:null,guestMail:null,staffMail:{transport:"microsoft-staging"}})[0];
  assert.equal(task.provider,"mail");if(task.provider!=="mail")throw new Error("Missing staging task");return task;
}
const health={pending:0,unknown:0,interrupted:0,rejected:0,maintenance:0,overdue:0,heldStaffMail:0,overdueHeldStaffMail:0,heartbeatAgeSeconds:0};
function storeFor(task:ReturnType<typeof stagingTask>,journal:DeliveryJournal):Pick<PostgresEnquiryJournal,"processBatch"|"recordWorkerHeartbeat"|"health">{
  return{async processBatch(run){await run({reference,plan:[task]},journal);return{processed:1};},
    async recordWorkerHeartbeat(){},async health(){return health;}};
}
test("Microsoft worker rejects altered envelopes and other environments before obtaining mail access",async()=>{
  const task=stagingTask();let touched=false;
  assert.deepEqual(task.payload.to,["akshaypatel.y@gmail.com"]);assert.deepEqual(task.payload.cc,[]);
  assert.match(task.payload.text,/Intended To: reservations@ahujaresidency.com/);
  const journal:DeliveryJournal={async verifyPlan(){touched=true;},async claim(){touched=true;return"claimed";},async record(){touched=true;}};
  const options={reference,acquireToken:async()=>"fixture",acquireMicrosoftToken:async()=>{touched=true;return"fixture";}};
  for(const change of [{sender:"other@example.com"},{to:["reservations@ahujaresidency.com"]},{cc:["seo@digitactix.com"]},
    {replyTo:["guest@example.com"]},{subject:"Different reference"},{text:"Unmarked message"}]){
    await assert.rejects(()=>processEnquiryQueue(storeFor({...task,payload:{...task.payload,...change}},journal),"preview",options),/approved environment/);
  }
  for(const environment of ["production","development"]as const){
    await assert.rejects(()=>processEnquiryQueue(storeFor(task,journal),environment,options),/restricted/);
  }
  assert.equal(touched,false);
});
test("Graph acceptance and uncertain sends both block replay through the durable journal",async()=>{
  for(const uncertain of [false,true]){
    let claim:DeliveryClaim="claimed";let sent=0;
    const journal:DeliveryJournal={async verifyPlan(){},async claim(){return claim;},async record(_r,_id,outcome){
      assert.equal(outcome.state,uncertain?"unknown":"accepted");claim=outcome.state==="accepted"?"accepted":"blocked";
    }};
    const options={reference,acquireToken:async()=>"fixture",acquireMicrosoftToken:async()=>"fixture-mail",
      http:(async(url,init)=>{
        sent++;assert.equal(String(url),"https://graph.microsoft.com/v1.0/users/reservations%40ahujaresidency.com/sendMail");
        const body=JSON.parse(String(init?.body));assert.deepEqual(body.message.toRecipients,[{emailAddress:{address:"akshaypatel.y@gmail.com"}}]);
        assert.deepEqual(body.message.ccRecipients,[]);
        if(uncertain)throw new Error("Synthetic lost response");return new Response(null,{status:202});
      })as typeof fetch};
    await processEnquiryQueue(storeFor(stagingTask(),journal),"preview",options);
    await processEnquiryQueue(storeFor(stagingTask(),journal),"preview",options);
    assert.equal(sent,1);
  }
});
test("mail broker rejects wrong mailboxes, stale tokens and secret-bearing errors",async()=>{
  const now=1_800_000_000_000;
  const good={access_token:"fixture-token-".repeat(5),refresh_token:"fixture-refresh-".repeat(5),scope:"https://graph.microsoft.com/Mail.Send",
    sender:"reservations@ahujaresidency.com",expires_at:now/1000+3600};
  const pool=(rows:unknown[])=>({query:async(sql:string)=>{assert.equal(sql,"SELECT enquiry_mail.staging_connection() AS credential");return{rows:rows.map(credential=>({credential}))};}}) as unknown as Pick<Pool,"query">;
  const options={now:()=>now,http:(async()=>{throw new Error("Synthetic renewal failure");})as typeof fetch};
  assert.equal(await getMicrosoftMailBrokerToken(pool([good]),options),good.access_token);
  for(const rows of [[],[good,good],[{...good,sender:"other@example.com"}],[{...good,access_token:"short"}],
    [{...good,expires_at:0}],[{...good,expires_at:"invalid"}],[{...good,scope:"Mail.Read"}]]){
    await assert.rejects(()=>getMicrosoftMailBrokerToken(pool(rows),options),/^Error: Microsoft staging authorization requires attention$/);
  }
  await assert.rejects(()=>getMicrosoftMailBrokerToken({query:async()=>{throw new Error("private refresh-token fixture");}} as unknown as Pick<Pool,"query">),
    /^Error: Microsoft staging authorization requires attention$/);
});

test("Vercel renews only send permission and persists rotation without overwriting a concurrent renewal",async()=>{
  const now=1_800_000_000_000;
  const prior={access_token:"fixture-old-access-".repeat(3),refresh_token:"fixture-old-refresh-".repeat(3),expires_at:0,
    sender:"reservations@ahujaresidency.com",scope:"profile openid email https://graph.microsoft.com/Mail.Send"};
  const renewed={access_token:"fixture-new-access-".repeat(3),refresh_token:"fixture-new-refresh-".repeat(3),
    expires_in:3600,token_type:"Bearer",scope:prior.scope};
  for(const concurrent of [false,true]){
    let reads=0;let saves=0;let requests=0;
    const pool={query:async(sql:string,args?:string[])=>{
      if(sql.startsWith("SELECT enquiry_mail.staging_connection")){reads++;return{rows:[{credential:prior}]};}
      assert.equal(sql,"SELECT enquiry_mail.save_staging_connection($1,$2::jsonb)");
      assert.match(args![0],/^[0-9a-f]{64}$/);assert.ok(!args![0].includes(prior.refresh_token));
      assert.deepEqual(JSON.parse(args![1]),{access_token:renewed.access_token,refresh_token:renewed.refresh_token,
        scope:prior.scope,expires_at:now/1000+3600,sender:prior.sender});
      saves++;return{rows:[{save_staging_connection:!concurrent}]};
    }}as unknown as Pick<Pool,"query">;
    const http=(async(url,init)=>{
      requests++;assert.equal(String(url),"https://login.microsoftonline.com/debc1cc4-2229-41dd-aa80-5d34e864c58d/oauth2/v2.0/token");
      assert.equal(init?.redirect,"error");assert.equal(init?.cache,"no-store");
      const form=init?.body as URLSearchParams;assert.equal(form.get("grant_type"),"refresh_token");
      assert.equal(form.get("scope"),"https://graph.microsoft.com/Mail.Send offline_access");
      assert.equal(form.get("refresh_token"),prior.refresh_token);assert.equal(form.has("client_secret"),false);
      return Response.json(renewed);
    })as typeof fetch;
    assert.equal(await getMicrosoftMailBrokerToken(pool,{now:()=>now,http}),renewed.access_token);
    assert.deepEqual([reads,saves,requests],[1,1,1]);
  }
});
