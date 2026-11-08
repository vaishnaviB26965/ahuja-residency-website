import assert from "node:assert/strict";
import test from "node:test";
import { down } from "../src/migrations/20261107_120000_approved_homepage_images.ts";

test("blocks rollback instead of clearing the ledger and allowing stale images to be promoted again", async () => {
  await assert.rejects(
    down(),
    /Cannot roll back approved homepage image promotion/,
  );
});
