import assert from "node:assert/strict";
import test from "node:test";
import { capabilitiesReady, stagingTargets } from "./check-staging-enquiries.mjs";

test("staging monitoring detects stopped recovery even when synthetic submissions remain enabled", () => {
  const target = { syntheticOnly: true, notice: "synthetic-test-only-v1" };
  const healthy = { enabled: true, recoveryReady: true, syntheticOnly: true, noticeVersion: target.notice };
  assert.equal(capabilitiesReady(healthy, target), true);
  for (const body of [null, [], {}, { ...healthy, recoveryReady: false }, { ...healthy, recoveryReady: undefined },
    { ...healthy, enabled: false }, { ...healthy, syntheticOnly: false }, { ...healthy, noticeVersion: "changed" },
    { ...healthy, recoveryReady: "true" }]) assert.equal(capabilitiesReady(body, target), false);
});

test("monitor targets cannot become public, foreign, credential-bearing or redirected URLs", () => {
  const good = "https://ahuja-residences-website-synthetic-akshaypatelys-projects.vercel.app";
  const manifest = (url) => ({ verification: { hostedWebsiteConnection: { deployments: {
    preview: { url }, productionStaged: { url: good },
  } } } });
  assert.equal(stagingTargets(manifest(good)).length, 2);
  for (const url of ["https://ahuja-residences-website.vercel.app", "https://example.invalid", good + "/other", good + "?token=secret",
    good.replace("https://", "https://user:secret@"), good.replace("https:", "http:")]) {
    assert.throws(() => stagingTargets(manifest(url)));
  }
  assert.throws(() => stagingTargets({}));
});
