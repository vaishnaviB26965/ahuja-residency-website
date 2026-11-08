import assert from "node:assert/strict";
import test from "node:test";
import {
  propertySearchLocationParam,
  propertySearchStayLengthParam,
  propertySearchTypeParam,
  resolvePropertySearchFilters,
} from "./property-search-filters.ts";

test("clean URLs honor stay dates independently of obsolete design values", () => {
  for (const design of [
    undefined,
    "new",
    "current",
    "unknown",
    ["new", "current"],
  ]) {
    assert.deepEqual(
      resolvePropertySearchFilters({
        design,
        "check-in": "2026-12-01",
        "check-out": "2026-12-03",
      }),
      {
        dates: { checkIn: "2026-12-01", checkOut: "2026-12-03", nights: 2 },
      },
    );
  }
});
test("dates take precedence while legacy stay-length links remain supported", () => {
  const dates = { "check-in": "2026-12-01", "check-out": "2027-01-01" };
  assert.equal(
    resolvePropertySearchFilters({
      ...dates,
      [propertySearchStayLengthParam]: "1-day",
    }).stayLength,
    undefined,
  );
  assert.equal(
    resolvePropertySearchFilters({
      [propertySearchStayLengthParam]: "one-month",
    }).stayLength,
    "one-month",
  );
});
test("invalid and repeated date inputs cannot narrow search results", () => {
  for (const dates of [
    { "check-in": "2026-12-03", "check-out": "2026-12-01" },
    { "check-in": ["2026-12-01", "2026-12-03"], "check-out": "2026-12-04" },
    { "check-in": "invalid", "check-out": "2026-12-04" },
  ])
    assert.equal(resolvePropertySearchFilters(dates).dates, undefined);
});
test("retains normalized location and supported property-type filters", () => {
  assert.deepEqual(
    resolvePropertySearchFilters({
      [propertySearchLocationParam]: "gURugram",
      [propertySearchTypeParam]: "hotel",
    }),
    { location: "Gurugram", propertyType: "hotel" },
  );
  assert.deepEqual(
    resolvePropertySearchFilters({
      [propertySearchLocationParam]: "unknown",
      [propertySearchTypeParam]: "unsupported",
      [propertySearchStayLengthParam]: "unsupported",
    }),
    {},
  );
});
