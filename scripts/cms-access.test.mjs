import assert from "node:assert/strict";
import test from "node:test";

import {
  authenticatedField,
  requireAdministratorToPublishCollection,
  requireAdministratorToPublishGlobal,
} from "../src/cms/access.ts";

const translate = (key) => key;

test("internal fields are hidden from anonymous reads", () => {
  assert.equal(authenticatedField({ req: {} }), false);
  assert.equal(authenticatedField({ req: { user: { role: "editor" } } }), true);
});

for (const [label, policy] of [
  ["collection", requireAdministratorToPublishCollection],
  ["global", requireAdministratorToPublishGlobal],
]) {
  test(`${label} editors can save only explicit drafts`, () => {
    const req = {
      t: translate,
      user: { role: "editor" },
    };

    assert.deepEqual(policy({ data: { _status: "draft" }, req }), {
      _status: "draft",
    });
    assert.throws(() => policy({ data: {}, req }), { status: 403 });
    assert.throws(
      () => policy({ data: { _status: "published" }, req }),
      { status: 403 },
    );
  });

  test(`${label} administrators can publish`, () => {
    const data = { _status: "published" };
    const req = {
      t: translate,
      user: { role: "administrator" },
    };

    assert.equal(policy({ data, req }), data);
  });
}
