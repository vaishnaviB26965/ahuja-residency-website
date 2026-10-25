import test from "node:test";
import assert from "node:assert/strict";
import type { Pool } from "pg";
import { dispatchMicrosoftStagingAlerts } from "./microsoft-alerts.ts";

const event="a89ece4e-309d-44b8-85ca-52d07b9f9648";
const claim="c7779b0b-b946-4f75-853b-e905b23d9222";
const alert={event_id:event,claim_id:claim,kind:"test",payload:{sender:"reservations@ahujaresidency.com",
  to:["akshaypatel.y@gmail.com","reservations@ahujaresidency.com"],cc:[],replyTo:[],
  subject:`[STAGING TEST] Ahuja cloud enquiry alerts — ${event}`,text:"Synthetic cloud alert test."}};

test("cloud alerts commit a held claim before Graph and cannot replay accepted or uncertain sends",async()=>{
  for(const uncertain of [false,true]){
    let pending=true;let sent=0;let stored=false;let state="";
    const pool={query:async(sql:string,args?:unknown[])=>{
      if(sql==="SELECT * FROM enquiry_mail.claim_staging_alert()"){
        if(!pending)return{rows:[]};pending=false;return{rows:[alert]};
      }
      assert.equal(sql,"SELECT enquiry_mail.finish_staging_alert($1::uuid,$2::uuid,$3,$4)");
      assert.deepEqual(args?.slice(0,2),[event,claim]);state=String(args![2]);stored=true;return{rows:[]};
    }}as unknown as Pick<Pool,"query">;
    const options={acquireToken:async()=>"fixture-token",http:(async(url,init)=>{
      assert.equal(pending,false);assert.equal(stored,false);sent++;
      assert.equal(String(url),"https://graph.microsoft.com/v1.0/users/reservations%40ahujaresidency.com/sendMail");
      const body=JSON.parse(String(init?.body));assert.equal(body.message.toRecipients.length,2);
      if(uncertain)throw new Error("Synthetic response lost");return new Response(null,{status:202});
    })as typeof fetch};
    const result=await dispatchMicrosoftStagingAlerts(pool,options);
    assert.equal(state,uncertain?"unknown":"accepted");assert.equal(result.held,uncertain?1:0);
    await dispatchMicrosoftStagingAlerts(pool,options);assert.equal(sent,1);
  }
});

test("only explicit throttling requeues a claimed cloud alert",async()=>{
  let reads=0;
  const pool={query:async(sql:string,args?:unknown[])=>{
    if(sql.startsWith("SELECT *"))return{rows:reads++===0?[alert]:[]};
    assert.deepEqual(args,[event,claim,"retry",120]);return{rows:[]};
  }}as unknown as Pick<Pool,"query">;
  const result=await dispatchMicrosoftStagingAlerts(pool,{acquireToken:async()=>"fixture",
    http:(async()=>new Response(null,{status:429,headers:{"Retry-After":"120"}}))as typeof fetch});
  assert.equal(result.deferred,1);
});

test("missing mail authorization leaves events pending and altered recipients are held without sending",async()=>{
  let claims=0;let sent=0;let held=0;
  const pool={query:async(sql:string,args?:unknown[])=>{
    if(sql.startsWith("SELECT *"))return{rows:claims++===0?[{...alert,payload:{...alert.payload,to:["other@example.com"]}}]:[]};
    assert.equal(args![2],"unknown");held++;return{rows:[]};
  }}as unknown as Pick<Pool,"query">;
  await assert.rejects(()=>dispatchMicrosoftStagingAlerts(pool,{acquireToken:async()=>{throw new Error("Unavailable");}}));
  assert.equal(claims,0);
  await dispatchMicrosoftStagingAlerts(pool,{acquireToken:async()=>"fixture",http:(async()=>{sent++;throw new Error("Must not send");})as typeof fetch});
  assert.equal(sent,0);assert.equal(held,1);
});
