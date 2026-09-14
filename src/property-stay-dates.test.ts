import assert from "node:assert/strict";
import test from "node:test";
import { resolveStayDates } from "./property-stay-dates.ts";

test("counts calendar nights across month, leap-year and daylight-saving boundaries", () => {
  assert.equal(resolveStayDates("2028-02-28", "2028-03-01")?.nights, 2);
  assert.equal(resolveStayDates("2026-03-07", "2026-03-09")?.nights, 2);
  assert.equal(resolveStayDates("2026-09-20", "2026-10-20")?.nights, 30);
});
test("rejects impossible, partial, repeated and reversed date input", () => {
  for (const [start, end] of [
    ["2026-02-30", "2026-03-04"], ["2026-09-20", ""],
    ["2026-09-20", "2026-09-20"], ["2026-09-20", "2026-09-19"],
    [["2026-09-20"], "2026-09-21"], ["invalid", "2026-09-21"],
  ]) assert.equal(resolveStayDates(start, end), undefined);
});
