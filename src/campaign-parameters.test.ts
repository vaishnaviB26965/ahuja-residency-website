import assert from "node:assert/strict";
import test from "node:test";
import { readCampaignParameters } from "./campaign-parameters.ts";
import { buildBookingUrl } from "./app/(frontend)/[locale]/_data/booking.ts";

test("only bounded campaign values are forwarded to booking providers", () => {
  const params = new URLSearchParams({
    utm_source: " search ", utm_campaign: "autumn", gclid: "ad-123",
    utm_content: "x".repeat(201), utm_term: "line\nbreak", email: "guest@example.com", design: "new",
  });
  assert.deepEqual(readCampaignParameters(params), { utm_source: "search", utm_campaign: "autumn", gclid: "ad-123" });
  const selection = { adults: 2, children: 1, rooms: 3, checkIn: "2026-10-01", checkOut: "2026-10-03" };
  for (const provider of [
    { provider: "bookmystay" as const, hotelId: "test" },
    { provider: "synxis" as const, hotelId: "test", chainId: "test-chain" },
  ]) {
    const url = new URL(buildBookingUrl(provider, selection, params));
    assert.equal(url.searchParams.get("utm_source"), "search");
    assert.equal(url.searchParams.get("gclid"), "ad-123");
    for (const key of ["email", "design", "utm_content", "utm_term"]) assert.equal(url.searchParams.has(key), false);
    if (provider.provider === "synxis") assert.equal(url.searchParams.get("rooms"), "2");
    else assert.match(url.pathname, /\/test\/2026-10-01\/2026-10-03\/2\/1$/);
  }
});
