import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

/** Only the two explicitly recorded protected stages; never the public alias. */
export function stagingTargets(manifest) {
  const deployments = manifest?.verification?.hostedWebsiteConnection?.deployments;
  return [
    { environment: "preview", deployment: deployments?.preview, syntheticOnly: true, notice: "synthetic-test-only-v1" },
    { environment: "production-staged", deployment: deployments?.productionStaged, syntheticOnly: false, notice: "sheets-enquiry-v1" },
  ].map(({ deployment, ...target }) => {
    const url = new URL(deployment?.url);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/" ||
      !/^ahuja-residences-website-[a-z0-9]+-akshaypatelys-projects\.vercel\.app$/.test(url.hostname)) {
      throw new Error("Unrecognized protected staging target");
    }
    return { ...target, url: url.origin };
  });
}

export function capabilitiesReady(body, target) {
  return body !== null && typeof body === "object" && !Array.isArray(body) &&
    body.enabled === true && body.recoveryReady === true &&
    body.syntheticOnly === target.syntheticOnly && body.noticeVersion === target.notice;
}

async function main() {
  const manifest = JSON.parse(await readFile(new URL("../research/lead-tracker-provisioning-2026-10-17.json", import.meta.url), "utf8"));
  const checks = stagingTargets(manifest).map((target) => {
    // Existing Vercel login supplies outer protection access; no worker/bypass secret is stored here.
    const response = spawnSync("vercel", ["curl", `${target.url}/api/enquiries/`, "--silent", "--show-error", "--max-time", "20"],
      { encoding: "utf8", timeout: 30_000, maxBuffer: 65_536 });
    let healthy = false;
    let reason = "monitor-unavailable";
    if (response.status === 0) {
      try {
        healthy = capabilitiesReady(JSON.parse(response.stdout), target);
        reason = healthy ? "healthy" : "delivery-not-ready";
      } catch { reason = "invalid-health-response"; }
    }
    // Never echo CLI stderr, response bodies, credentials, guest data or references.
    return { environment: target.environment, url: target.url, healthy, reason };
  });
  console.log(JSON.stringify({ checkedAt: new Date().toISOString(), checks }));
  if (checks.some((check) => !check.healthy)) process.exitCode = 2;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(() => {
    console.log(JSON.stringify({ checkedAt: new Date().toISOString(), monitorError: "configuration-unavailable" }));
    process.exitCode = 2;
  });
}
