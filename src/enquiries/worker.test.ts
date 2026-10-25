import assert from "node:assert/strict";
import test from "node:test";
import { processEnquiryQueue } from "./worker.ts";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import type { PostgresEnquiryJournal } from "./journal.ts";

function store():Pick<PostgresEnquiryJournal,"processBatch"|"recordWorkerHeartbeat"|"health"> {
  return {async processBatch(){return {processed:0};},async recordWorkerHeartbeat(){},
    async health(){return {pending:0,unknown:0,interrupted:0,rejected:0,maintenance:0,overdue:0,heartbeatAgeSeconds:0};}};
}

test("worker selects the actual deployment identity and bounds busy queues",async()=>{
  let batches=0;let identities=0;let heartbeats=0;
  const journal={...store(),async processBatch(){batches++;return {processed:2};},async recordWorkerHeartbeat(){heartbeats++;}};
  const result=await processEnquiryQueue(journal,"production",{verifyTracker:async()=>({tableId:"synthetic",range:{sheetId:1,endRowIndex:2,endColumnIndex:1}}),acquireToken:async(environment)=>{
    assert.equal(environment,"production");identities++;return "synthetic-token";
  }});
  assert.equal(result.processed,20);assert.equal(batches,10);assert.equal(identities,1);assert.equal(heartbeats,1);
});

test("missing Google identity cannot claim work or report a new healthy heartbeat",async()=>{
  let touched=false;
  const journal={...store(),async processBatch(){touched=true;return {processed:0};},async recordWorkerHeartbeat(){touched=true;}};
  await assert.rejects(processEnquiryQueue(journal,"preview",{verifyTracker:async()=>({tableId:"synthetic",range:{sheetId:1,endRowIndex:2,endColumnIndex:1}}),acquireToken:async()=>{throw new Error("Auth unavailable");}}));
  assert.equal(touched,false);
});

test("worker blocks cross-environment Sheets and every Salesforce/mail task before delivery",async()=>{
  const now=new Date();const reference="enq-worker-test";
  const context={reference,submittedAt:now,noticeAcknowledgedAt:now,privacyNoticeVersion:"synthetic-only",
    pageUrl:"https://example.invalid/contact-us/",locale:"en" as const,campaign:{}};
  const input={kind:"contact",fullName:"TEST Worker",email:"test@example.invalid",phone:"00123456789",service:"hotels",query:"Synthetic"};
  const production=buildEnquiryDeliveryPlan(input,context,{sheets:{environment:"production"},salesforce:null,staffMail:null,guestMail:null});
  const mail=buildEnquiryDeliveryPlan(input,context,{sheets:null,salesforce:null,guestMail:null,
    staffMail:{sender:"sender@example.invalid",subject:"Synthetic"}});
  const crm=buildEnquiryDeliveryPlan(input,context,{sheets:null,staffMail:null,guestMail:null,
    salesforce:{instanceUrl:"https://example.my.salesforce.com",apiVersion:"v66.0",fields:{LastName:"fullName"},constants:{Company:"Synthetic"}}});
  for(const plan of [production,mail,crm]) {
    const journal={...store(),async processBatch(run:Parameters<PostgresEnquiryJournal["processBatch"]>[0]){
      await run({reference,plan},{async verifyPlan(){throw new Error("Must not reach delivery");},async claim(){throw new Error("Must not claim");},async record(){}});
      return {processed:1};
    }};
    await assert.rejects(processEnquiryQueue(journal,"preview",{verifyTracker:async()=>({tableId:"synthetic",range:{sheetId:1,endRowIndex:2,endColumnIndex:1}}),acquireToken:async()=>"synthetic-token"}),/approved environment/);
  }
});

test("immediate dispatch targets one saved enquiry and cannot refresh the recovery heartbeat", async () => {
  const reference = "enq-saved-submission";
  let batches = 0;
  let heartbeats = 0;
  const journal = { ...store(), async processBatch(_run: Parameters<PostgresEnquiryJournal["processBatch"]>[0], selected?: string) {
    assert.equal(selected, reference);
    batches++;
    return { processed: 1 };
  }, async recordWorkerHeartbeat() { heartbeats++; } };
  const result = await processEnquiryQueue(journal, "preview", { reference, verifyTracker:async()=>({tableId:"synthetic",range:{sheetId:1,endRowIndex:2,endColumnIndex:1}}),acquireToken: async () => "synthetic-token" });
  assert.equal(result.processed, 1);
  assert.equal(batches, 1);
  assert.equal(heartbeats, 0);
  await assert.rejects(processEnquiryQueue(journal, "preview", { reference: "", verifyTracker:async()=>({tableId:"synthetic",range:{sheetId:1,endRowIndex:2,endColumnIndex:1}}),acquireToken: async () => "synthetic-token" }), /saved enquiry reference/);
});


test("recovery checks every environment-bound layout before claiming work or refreshing health", async () => {
  const kinds: string[] = []; let touched = false;
  const journal = { ...store(), async processBatch() { touched = true; return { processed: 0 }; },
    async recordWorkerHeartbeat() { touched = true; } };
  await assert.rejects(processEnquiryQueue(journal, "production", {
    acquireToken: async () => "synthetic-token",
    verifyTracker: async (target) => {
      kinds.push(target.kind);
      assert.notEqual(target.spreadsheetId, "1Lz8cdAhMg1Cn-7rCoW1Sw_Eo7iTiQwCgkdBqhDedBDE");
      throw new Error("Schema or access drift");
    },
  }), /Schema or access drift/);
  assert.equal(new Set(kinds).size, 8);
  assert.equal(touched, false);
});
