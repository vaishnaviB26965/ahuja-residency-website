import assert from "node:assert/strict";
import test from "node:test";
import { enquiryConfiguration, LIVE_ENQUIRY_NOTICE_VERSION } from "./configuration.ts";
import { GOOGLE_SHEETS_PROJECT } from "./google-identity.ts";

test("local rehearsal stays synthetic and stopping acceptance does not stop dispatch", () => {
  const url = "postgresql://localhost/ahuja_enquiry_rehearsal";
  const env = { ENQUIRY_ACCEPT_ENABLED: "test-only", ENQUIRY_DISPATCH_ENABLED: "test-only", ENQUIRY_DATABASE_URL: url };
  assert.equal(enquiryConfiguration("accept", env)?.databaseUrl, url);
  assert.equal(enquiryConfiguration("accept", env)?.syntheticOnly, true);
  assert.equal(enquiryConfiguration("dispatch", { ...env, ENQUIRY_ACCEPT_ENABLED: "" })?.databaseUrl, url);
  for(const flag of ["","true","sheets-only"]) assert.equal(enquiryConfiguration("accept", { ...env, ENQUIRY_ACCEPT_ENABLED: flag }), undefined);
  assert.equal(enquiryConfiguration("accept", { ...env, VERCEL_ENV: "production" }), undefined);
  assert.throws(() => enquiryConfiguration("accept", { ...env, VERCEL: "1", VERCEL_ENV: "preview" }));
  for (const target of ["postgresql://db.example.com/ahuja_enquiry_rehearsal", "postgresql://localhost/cms", "https://localhost/ahuja_enquiry_rehearsal"]) {
    assert.throws(() => enquiryConfiguration("accept", { ...env, ENQUIRY_DATABASE_URL: target }));
  }
});

const hosted = { VERCEL:"1", VERCEL_ENV:"preview", VERCEL_PROJECT_ID:GOOGLE_SHEETS_PROJECT.vercelProjectId,
  ENQUIRY_ACCEPT_ENABLED:"test-only",ENQUIRY_DISPATCH_ENABLED:"test-only",
  ENQUIRY_ACCEPT_DATABASE_URL:"postgresql://accept:test@db.example.invalid/enquiries?sslmode=verify-full",
  ENQUIRY_WORKER_DATABASE_URL:"postgresql://worker:test@db.example.invalid/enquiries?sslmode=verify-full" };

test("hosted Preview selects TEST and separate operation credentials; production requires its explicit contract",()=>{
  assert.equal(enquiryConfiguration("accept",hosted)?.environment,"preview");
  assert.equal(enquiryConfiguration("dispatch",hosted)?.databaseUrl,hosted.ENQUIRY_WORKER_DATABASE_URL);
  const production = {...hosted,VERCEL_ENV:"production",ENQUIRY_ACCEPT_ENABLED:"sheets-only",ENQUIRY_DISPATCH_ENABLED:"sheets-only",
    ENQUIRY_NOTICE_VERSION:LIVE_ENQUIRY_NOTICE_VERSION,ENQUIRY_RETENTION_DAYS:"7"};
  assert.equal(enquiryConfiguration("accept",production)?.syntheticOnly,false);
  assert.equal(enquiryConfiguration("accept",production)?.retentionDays,7);
  for(const override of [{ENQUIRY_RETENTION_DAYS:""},{ENQUIRY_RETENTION_DAYS:"0"},{ENQUIRY_RETENTION_DAYS:"1.5"},
    {ENQUIRY_NOTICE_VERSION:"unapproved"},{ENQUIRY_ACCEPT_ENABLED:"test-only"}]) {
    assert.throws(()=>enquiryConfiguration("accept",{...production,...override}));
  }
});

test("cross-environment routes, missing identities and insecure/overridden TLS fail closed",()=>{
  for(const override of [{VERCEL_PROJECT_ID:"different"},{VERCEL_ENV:"development"},{ENQUIRY_ACCEPT_ENABLED:"sheets-only"},
    {ENQUIRY_ACCEPT_DATABASE_URL:""},{ENQUIRY_ACCEPT_DATABASE_URL:"postgresql://accept:test@localhost/enquiries?sslmode=verify-full"},
    {ENQUIRY_ACCEPT_DATABASE_URL:hosted.ENQUIRY_ACCEPT_DATABASE_URL.replace("verify-full","require")},
    {ENQUIRY_ACCEPT_DATABASE_URL:hosted.ENQUIRY_ACCEPT_DATABASE_URL+"&ssl=false"},
    {ENQUIRY_ACCEPT_DATABASE_URL:hosted.ENQUIRY_ACCEPT_DATABASE_URL+"&sslmode=disable"}]) {
    assert.throws(()=>enquiryConfiguration("accept",{...hosted,...override}));
  }
});

test("optional Resend staff mail requires the approved Preview and never changes production routing", () => {
  const enabled = { ...hosted, ENQUIRY_STAFF_MAIL_MODE: "resend-staging", ENQUIRY_RESEND_API_KEY: "re_synthetic_test_key_only" };
  assert.equal(enquiryConfiguration("accept", enabled)?.staffMail, "resend-staging");
  assert.equal(enquiryConfiguration("dispatch", enabled)?.syntheticOnly, true);
  assert.equal(enquiryConfiguration("accept", hosted)?.staffMail, undefined);
  for (const override of [{ VERCEL: "" }, { VERCEL_ENV: "production" }, { VERCEL_ENV: "development" },
    { VERCEL_PROJECT_ID: "different" }, { ENQUIRY_STAFF_MAIL_MODE: "resend" },
    { ENQUIRY_RESEND_API_KEY: "" }, { ENQUIRY_RESEND_API_KEY: "not-a-key" }]) {
    assert.throws(() => enquiryConfiguration("accept", { ...enabled, ...override }), /Mail requires/);
  }
});

test("Microsoft mail is enabled only in the approved synthetic Preview without a mailbox secret in Vercel",()=>{
  const enabled={...hosted,ENQUIRY_STAFF_MAIL_MODE:"microsoft-staging"};
  assert.equal(enquiryConfiguration("accept",enabled)?.staffMail,"microsoft-staging");
  assert.equal(enquiryConfiguration("dispatch",enabled)?.syntheticOnly,true);
  for(const override of [{VERCEL:""},{VERCEL_ENV:"production"},{VERCEL_ENV:"development"},{VERCEL_PROJECT_ID:"other"}]){
    assert.throws(()=>enquiryConfiguration("dispatch",{...enabled,...override}),/Mail requires/);
  }
});
