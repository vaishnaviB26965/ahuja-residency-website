import assert from "node:assert/strict";
import test from "node:test";
import { randomBytes,randomUUID } from "node:crypto";
import { Pool } from "pg";
import { prepareEnquiryDatabase } from "./database-provisioning.ts";
import { enquiryDatabaseRole,verifyEnquiryDatabase } from "./database-access.ts";
import { TEST_ENQUIRY_NOTICE_VERSION,LIVE_ENQUIRY_NOTICE_VERSION,type EnquiryConfiguration } from "./configuration.ts";
import { PostgresEnquiryJournal } from "./journal.ts";
import { buildEnquiryDeliveryPlan } from "./delivery-plan.ts";
import { enquiryHealthReady } from "./health.ts";

const database=process.env.ENQUIRY_TEST_DATABASE_URL;
test("real PostgreSQL grants isolate acceptance, delivery and owner-controlled configuration",{skip:!database},async()=>{
  const adminUrl=new URL(database!);
  assert.ok(["127.0.0.1","localhost"].includes(adminUrl.hostname)&&adminUrl.pathname.endsWith("_enquiry_rehearsal"),"Local disposable rehearsal only");
  const admin=new Pool({connectionString:adminUrl.href,max:1});
  const name=`access_${randomBytes(6).toString("hex")}_enquiry_rehearsal`;
  const passwords={accept:randomBytes(32).toString("hex"),dispatch:randomBytes(32).toString("hex")};
  const binding={environment:"preview" as const,noticeVersion:TEST_ENQUIRY_NOTICE_VERSION,retentionDays:1};
  const pools:Pool[]=[];
  let prepared=false;
  let peerCreated=false;
  let peerPrepared=false;
  const peerName=`access_${randomBytes(6).toString("hex")}_enquiry_rehearsal`;
  await admin.query(`CREATE DATABASE ${name}`);
  adminUrl.pathname=name;
  const owner=new Pool({connectionString:adminUrl.href,max:1});
  try{
    await owner.query("CREATE TABLE public.synthetic_cms(id integer)");
    await assert.rejects(prepareEnquiryDatabase(owner,binding,passwords),/isolated enquiry database/);
    await owner.query("DROP TABLE public.synthetic_cms");
    await prepareEnquiryDatabase(owner,binding,passwords);
    prepared=true;
    await assert.rejects(prepareEnquiryDatabase(owner,binding,passwords),/already exist/);
    const config:EnquiryConfiguration={databaseUrl:adminUrl.href,environment:"preview",hosted:true,syntheticOnly:true,retentionDays:1,noticeVersion:TEST_ENQUIRY_NOTICE_VERSION};
    const peerPasswords={accept:randomBytes(32).toString("hex"),dispatch:randomBytes(32).toString("hex")};
    const rolePool=(operation:"accept"|"dispatch", environment:"preview"|"production"="preview", target=name)=>{
      const url=new URL(adminUrl);url.pathname=target;
      url.username=enquiryDatabaseRole(environment,operation);url.password=(environment==="preview"?passwords:peerPasswords)[operation];
      const pool=new Pool({connectionString:url.href,max:2});pools.push(pool);return pool;
    };
    const accept=rolePool("accept");const worker=rolePool("dispatch");
    await verifyEnquiryDatabase(accept,config,"accept");
    await verifyEnquiryDatabase(worker,config,"dispatch");
    await admin.query(`CREATE DATABASE ${peerName}`);
    peerCreated=true;
    const peerUrl=new URL(adminUrl);peerUrl.pathname=peerName;
    const peerOwner=new Pool({connectionString:peerUrl.href,max:1});pools.push(peerOwner);
    await prepareEnquiryDatabase(peerOwner,{environment:"production",noticeVersion:LIVE_ENQUIRY_NOTICE_VERSION,retentionDays:7},peerPasswords);
    peerPrepared=true;
    await verifyEnquiryDatabase(rolePool("accept","production",peerName),{...config,environment:"production",syntheticOnly:false,retentionDays:7,noticeVersion:LIVE_ENQUIRY_NOTICE_VERSION},"accept");
    await assert.rejects(rolePool("accept","preview",peerName).query("SELECT 1"),(error:{code?:string})=>error.code==="42501","TEST role cannot connect to production database");
    await assert.rejects(rolePool("accept","production",name).query("SELECT 1"),(error:{code?:string})=>error.code==="42501","Production role cannot connect to TEST database");
    await assert.rejects(verifyEnquiryDatabase(owner,config,"accept"),/not approved/);
    await assert.rejects(verifyEnquiryDatabase(worker,config,"accept"),/not approved/);
    const now=new Date();const reference=`enq-${randomUUID()}`;
    const plan=buildEnquiryDeliveryPlan({kind:"contact",fullName:"TEST Permissions",email:"test@example.invalid",phone:"00123456789",service:"hotels",query:"Synthetic"},
      {reference,submittedAt:now,noticeAcknowledgedAt:now,privacyNoticeVersion:TEST_ENQUIRY_NOTICE_VERSION,pageUrl:"https://example.invalid/contact-us/",locale:"en",campaign:{}},
      {sheets:{environment:"preview"},salesforce:null,staffMail:null,guestMail:null});
    const input={key:randomUUID(),reference,payloadHash:"synthetic",plan,retentionDays:1};
    const store=new PostgresEnquiryJournal(accept);
    assert.equal((await store.accept(input)).reference,reference);
    for(const sql of ["UPDATE enquiry.requests SET payload_hash='tampered'","UPDATE enquiry.tasks SET state='accepted'","DELETE FROM enquiry.requests","UPDATE enquiry.configuration SET retention_days=2","CREATE TEMP TABLE unexpected(id integer)"]) {
      await assert.rejects(accept.query(sql),(error:{code?:string})=>error.code==="42501");
    }
    await assert.rejects(new PostgresEnquiryJournal(worker).accept({...input,key:randomUUID(),reference:`enq-${randomUUID()}`}),(error:{code?:string})=>error.code==="42501");
    const delivery=new PostgresEnquiryJournal(worker);
    assert.equal(enquiryHealthReady(await delivery.health()),false,"Worker must run before hosted acceptance");
    await delivery.recordWorkerHeartbeat();
    assert.equal(enquiryHealthReady(await delivery.health()),true);
    const task=plan[0];
    await worker.query("UPDATE enquiry.tasks SET state='in_flight',claimed_at=now() WHERE reference=$1",[reference]);
    assert.equal((await delivery.health()).interrupted,0,"Normal active delivery is not an interrupted claim");
    await worker.query("UPDATE enquiry.tasks SET claimed_at=now()-interval '6 minutes' WHERE reference=$1",[reference]);
    assert.equal((await delivery.health()).interrupted,1);
    await worker.query("UPDATE enquiry.tasks SET state='accepted' WHERE reference=$1 AND task_id=$2",[reference,task.id]);
    await owner.query(`GRANT UPDATE(state) ON enquiry.tasks TO ${enquiryDatabaseRole("preview","accept")}`);
    await assert.rejects(verifyEnquiryDatabase(accept,config,"accept"),/not approved/,"Column-level grant creep must fail closed");
    await owner.query(`REVOKE UPDATE(state) ON enquiry.tasks FROM ${enquiryDatabaseRole("preview","accept")}`);
    await verifyEnquiryDatabase(accept,config,"accept");
    await owner.query("UPDATE enquiry.configuration SET environment='production'");
    await assert.rejects(verifyEnquiryDatabase(accept,config,"accept"),/not approved/);
    await owner.query("UPDATE enquiry.requests SET expires_at=now()-interval '1 minute'");
    await delivery.processBatch(async()=>{throw new Error("Completed work must not resend");});
    assert.equal((await owner.query("SELECT 1 FROM enquiry.requests")).rowCount,0,"Worker may purge completed requests and cascade their tasks");
  }finally{
    await Promise.all(pools.map(pool=>pool.end()));await owner.end();
    await admin.query(`DROP DATABASE ${name}`);
    if(peerCreated)await admin.query(`DROP DATABASE ${peerName}`);
    if(prepared)for(const operation of ["accept","dispatch"] as const)await admin.query(`DROP ROLE ${enquiryDatabaseRole("preview",operation)}`);
    if(peerPrepared)for(const operation of ["accept","dispatch"] as const)await admin.query(`DROP ROLE ${enquiryDatabaseRole("production",operation)}`);
    await admin.end();
  }
});
