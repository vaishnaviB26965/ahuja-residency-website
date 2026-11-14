import assert from "node:assert/strict";
import test from "node:test";
import { enquiryAcceptanceReady, enquiryHealthReady, type EnquiryHealth } from "./health.ts";
import { hostedEnquiryConnectionOptions } from "./database-access.ts";
import { getTrackerDestination, trackerMatchesEnvironment } from "./tracker-destinations.ts";

test("health distinguishes fresh pending work from stopped workers and unresolved deliveries",()=>{
  const healthy: EnquiryHealth = {pending:2,unknown:0,interrupted:0,rejected:0,maintenance:0,overdue:0,heldStaffMail:0,overdueHeldStaffMail:0,heartbeatAgeSeconds:20};
  assert.equal(enquiryHealthReady(healthy),true);
  for(const override of [{heartbeatAgeSeconds:null},{heartbeatAgeSeconds:301},{unknown:1},{interrupted:1},{rejected:1},{overdue:1}]) {
    assert.equal(enquiryHealthReady({...healthy,...override}),false);
  }
});

test("synthetic review can use manual recovery without masking unresolved delivery", () => {
  const manual: EnquiryHealth = { pending: 0, unknown: 0, interrupted: 0, rejected: 0, maintenance: 0, overdue: 0, heldStaffMail: 0, overdueHeldStaffMail: 0, heartbeatAgeSeconds: null };
  assert.equal(enquiryHealthReady(manual), false);
  assert.equal(enquiryHealthReady(manual, false), true);
  for (const field of ["unknown", "interrupted", "rejected", "overdue"] as const) {
    assert.equal(enquiryHealthReady({ ...manual, [field]: 1 }, false), false);
  }
});

test("isolated unknown staff mail permits acceptance without reporting delivery recovery complete", () => {
  const held: EnquiryHealth = { pending: 0, unknown: 1, interrupted: 0, rejected: 0, maintenance: 0,
    overdue: 1, heldStaffMail: 1, overdueHeldStaffMail: 1, heartbeatAgeSeconds: 20 };
  assert.equal(enquiryAcceptanceReady(held), true);
  assert.equal(enquiryHealthReady(held), false, "The unresolved send must remain visible to monitoring");
  assert.equal(enquiryAcceptanceReady({ ...held, overdue: 0, overdueHeldStaffMail: 0 }), true);
  for (const override of [{ heartbeatAgeSeconds: null }, { heartbeatAgeSeconds: 301 },
    { unknown: 2 }, { overdue: 2 }, { interrupted: 1 }, { rejected: 1 },
    { heldStaffMail: 0 }, { heldStaffMail: 2 }, { overdueHeldStaffMail: 2 },
    { heldStaffMail: NaN }, { overdueHeldStaffMail: -1 }]) {
    assert.equal(enquiryAcceptanceReady({ ...held, ...override }), false);
  }
});

test("database CA options retain hostname/certificate verification instead of URL overrides",()=>{
  const options=hostedEnquiryConnectionOptions("postgresql://user:secret@db.example.invalid/leads?sslmode=verify-full","CERT\\nLINE");
  assert.equal(new URL(options.connectionString).search,"");
  assert.equal(options.ssl.rejectUnauthorized,true);
  assert.equal(options.ssl.ca,"CERT\nLINE");
  assert.throws(()=>hostedEnquiryConnectionOptions("postgresql://user:secret@db.example.invalid/leads?sslmode=require"));
  assert.throws(()=>hostedEnquiryConnectionOptions("postgresql://user:secret@db.example.invalid/leads?sslmode=verify-full&ssl=false"));
});

test("persisted worker plans cannot cross the TEST/production file and table boundary",()=>{
  const target=getTrackerDestination("production","contact");
  assert.equal(trackerMatchesEnvironment(target,"production"),true);
  assert.equal(trackerMatchesEnvironment(target,"preview"),false);
  assert.equal(trackerMatchesEnvironment(getTrackerDestination("development","contact"),"preview"),true);
  assert.equal(trackerMatchesEnvironment({...target,tableId:"different"},"production"),false);
});
