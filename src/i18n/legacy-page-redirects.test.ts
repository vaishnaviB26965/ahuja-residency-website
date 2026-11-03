import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { legacyPageRedirects } from "./legacy-page-redirects.ts";
import { unstable_getResponseFromNextConfig, getRedirectUrl } from "next/experimental/testing/server.js";

test("legacy aliases target existing local pages, in both locales and slash forms", () => {
  const routes = new Set(readFileSync(new URL("./public-routes.txt", import.meta.url), "utf8")
    .split("\n").map((line) => line.split("\t")[1]));
  const sources = new Set(legacyPageRedirects.map((entry) => entry.source));
  assert.equal(sources.size, legacyPageRedirects.length);
  for (const entry of legacyPageRedirects) {
    assert.ok(routes.has(entry.destination.replace(/^\/ja\//, "/")), entry.destination);
    assert.equal(sources.has(entry.destination), false, "no redirect chains or loops");
    assert.equal(entry.permanent, true);
    assert.equal(entry.destination.startsWith("/ja/"), entry.source.startsWith("/ja/"));
    const alternate = entry.source.endsWith("/") ? entry.source.slice(0, -1) : `${entry.source}/`;
    assert.equal(legacyPageRedirects.find((item) => item.source === alternate)?.destination, entry.destination);
  }
  assert.equal(sources.has("/privacy-policy/"), false);
  assert.equal(sources.has("/jobs/sales-manager-hotels-vertical/"), false);
});

test("Next redirects preserve query context and do not swallow unknown URLs", async () => {
  const nextConfig = { skipTrailingSlashRedirect: true, async redirects() { return legacyPageRedirects; } };
  for (const entry of legacyPageRedirects) {
    const result = await unstable_getResponseFromNextConfig({
      url: `https://example.com${entry.source}?utm_source=search&design=new`, nextConfig,
    });
    assert.equal(result.status, 308);
    const target = new URL(getRedirectUrl(result)!);
    assert.equal(target.pathname, entry.destination);
    assert.equal(target.searchParams.get("utm_source"), "search");
    assert.equal(target.searchParams.get("design"), "new");
  }
  const unknown = await unstable_getResponseFromNextConfig({ url: "https://example.com/contact/somewhere/", nextConfig });
  assert.equal(getRedirectUrl(unknown), null);
  for (const path of ["/hotels/ahuja-residency-sage/", "/ja/service-apartments/emaar-mgf-the-villas-dlf-phase-2-sector-25-gurugram/"]) {
    const active = await unstable_getResponseFromNextConfig({ url: `https://example.com${path}`, nextConfig });
    assert.equal(getRedirectUrl(active), null, path);
  }
});
