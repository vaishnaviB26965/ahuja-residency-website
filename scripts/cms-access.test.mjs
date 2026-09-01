import assert from "node:assert/strict";
import test from "node:test";

import {
  authenticatedField,
  canManagePublishedContent,
  createMediaWithDurableStorage,
  createDraftsOrPublishAsAdministrator,
  releaseAdministratorField,
  releaseAdministrators,
  requireAdministratorToPublishCollection,
  requireAdministratorToPublishGlobal,
  requireAdministratorToRestoreCollectionVersion,
  requireAdministratorToRestoreGlobalVersion,
  updateDraftsOrManagePublishedContent,
} from "../src/cms/access.ts";

const translate = (key) => key;
const administrator = { role: "administrator" };
const editor = { role: "editor" };

const localEnvironment = {
  CMS_ALLOW_LOCAL_RELEASES: "1",
  DATABASE_URL:
    "postgresql://payload:payload@127.0.0.1:5433/ahuja_residences",
};
const previewEnvironment = {
  DATABASE_URL: "postgresql://payload:payload@db.example.com:5432/ahuja",
  VERCEL: "1",
  VERCEL_ENV: "preview",
};
const productionEnvironment = {
  DATABASE_URL: "postgresql://payload:payload@db.example.com:5432/ahuja",
  VERCEL: "1",
  VERCEL_ENV: "production",
};

test("internal fields are hidden from anonymous reads", () => {
  assert.equal(authenticatedField({ req: {} }), false);
  assert.equal(authenticatedField({ req: { user: editor } }), true);
});

test("published content can change only in Production or the opted-in Docker fixture", () => {
  assert.equal(canManagePublishedContent(productionEnvironment), true);
  assert.equal(canManagePublishedContent(previewEnvironment), false);
  assert.equal(canManagePublishedContent(localEnvironment), true);
  assert.equal(
    canManagePublishedContent({
      CMS_ALLOW_LOCAL_RELEASES: "1",
      DATABASE_URL:
        "postgresql://payload:payload@localhost:5433/ahuja_residences",
    }),
    true,
  );
  assert.equal(
    canManagePublishedContent({
      CMS_ALLOW_LOCAL_RELEASES: "1",
      DATABASE_URL: "postgresql://payload:payload@127.0.0.1:5433/shared",
    }),
    false,
  );
  assert.equal(
    canManagePublishedContent({
      CMS_ALLOW_LOCAL_RELEASES: "1",
      DATABASE_URL:
        "postgresql://payload:payload@127.0.0.1:5432/ahuja_residences",
    }),
    false,
  );
  assert.equal(
    canManagePublishedContent({
      DATABASE_URL:
        "postgresql://payload:payload@127.0.0.1:5433/ahuja_residences",
    }),
    false,
  );
  assert.equal(
    canManagePublishedContent({
      DATABASE_URL: "postgresql://payload:payload@db.example.com:5432/ahuja",
    }),
    false,
  );
  assert.equal(canManagePublishedContent({ DATABASE_URL: "invalid" }), false);
  assert.equal(canManagePublishedContent({}), false);
});

test("Media creation requires durable Blob storage or the disposable Docker fixture", () => {
  withEnvironment(previewEnvironment, () => {
    assert.equal(
      createMediaWithDurableStorage({ req: { user: editor } }),
      false,
    );
  });

  withEnvironment(
    { ...previewEnvironment, BLOB_READ_WRITE_TOKEN: "preview-store-token" },
    () => {
      assert.equal(
        createMediaWithDurableStorage({ req: { user: editor } }),
        true,
      );
      assert.equal(createMediaWithDurableStorage({ req: {} }), false);
    },
  );

  withEnvironment(localEnvironment, () => {
    assert.equal(
      createMediaWithDurableStorage({ req: { user: editor } }),
      true,
    );
  });

  withEnvironment(
    {
      BLOB_PUBLIC_HOSTNAME: "preview-store.public.blob.vercel-storage.com",
      DATABASE_URL: "postgresql://payload:payload@db.example.com:5432/ahuja",
    },
    () => {
      assert.equal(
        createMediaWithDurableStorage({ req: { user: editor } }),
        false,
      );
    },
  );
});

test("published create, update, delete, and role controls share one release boundary", () => {
  withEnvironment(previewEnvironment, () => {
    assert.equal(
      createDraftsOrPublishAsAdministrator({
        data: { _status: "published" },
        req: { user: administrator },
      }),
      false,
    );
    assert.equal(
      updateDraftsOrManagePublishedContent({
        data: { _status: "published" },
        req: { user: administrator },
      }),
      false,
    );
    assert.equal(releaseAdministrators({ req: { user: administrator } }), false);
    assert.equal(
      releaseAdministratorField({ req: { user: administrator } }),
      false,
    );
    assert.equal(
      createDraftsOrPublishAsAdministrator({
        data: { _status: "draft" },
        req: { user: editor },
      }),
      true,
    );
  });

  withEnvironment(productionEnvironment, () => {
    assert.equal(
      createDraftsOrPublishAsAdministrator({
        data: { _status: "published" },
        req: { user: administrator },
      }),
      true,
    );
    assert.equal(
      updateDraftsOrManagePublishedContent({
        data: { _status: "published" },
        req: { user: administrator },
      }),
      true,
    );
    assert.equal(releaseAdministrators({ req: { user: administrator } }), true);
    assert.equal(releaseAdministrators({ req: { user: editor } }), false);
  });
});

for (const [label, policy] of [
  ["collection", requireAdministratorToPublishCollection],
  ["global", requireAdministratorToPublishGlobal],
]) {
  test(`${label} explicit drafts remain editable outside Production`, () => {
    withEnvironment(previewEnvironment, () => {
      const data = { _status: "draft", title: "Reviewed draft" };
      const req = {
        context: {},
        query: { draft: "true" },
        t: translate,
        user: editor,
      };

      assert.equal(
        policy({ data, originalDoc: { _status: "published" }, req }),
        data,
      );
    });
  });

  test(`${label} Preview cannot publish or unpublish`, () => {
    withEnvironment(previewEnvironment, () => {
      const req = {
        context: {},
        query: {},
        t: translate,
        user: administrator,
      };

      assert.throws(
        () =>
          policy({
            data: { _status: "published" },
            originalDoc: { _status: "draft" },
            req,
          }),
        { status: 403 },
      );
      assert.throws(
        () =>
          policy({
            data: { _status: "draft" },
            originalDoc: { _status: "published" },
            req,
          }),
        { status: 403 },
      );
    });
  });

  test(`${label} Production administrators can publish and unpublish`, () => {
    withEnvironment(productionEnvironment, () => {
      const req = {
        context: {},
        query: {},
        t: translate,
        user: administrator,
      };
      const published = { _status: "published" };
      const draft = { _status: "draft" };

      assert.equal(
        policy({ data: published, originalDoc: draft, req }),
        published,
      );
      assert.equal(
        policy({ data: draft, originalDoc: published, req }),
        draft,
      );
    });
  });
}

test("collection version restore is draft-only outside the release environment", () => {
  withEnvironment(previewEnvironment, () => {
    const draftArgs = { draft: true };
    const draftReq = { context: {}, t: translate, user: editor };

    assert.equal(
      requireAdministratorToRestoreCollectionVersion({
        args: draftArgs,
        operation: "restoreVersion",
        req: draftReq,
      }),
      draftArgs,
    );
    assert.throws(
      () =>
        requireAdministratorToRestoreCollectionVersion({
          args: { draft: false },
          operation: "restoreVersion",
          req: { context: {}, t: translate, user: administrator },
        }),
      { status: 403 },
    );
  });

  withEnvironment(productionEnvironment, () => {
    const args = { draft: false };
    assert.equal(
      requireAdministratorToRestoreCollectionVersion({
        args,
        operation: "restoreVersion",
        req: { context: {}, t: translate, user: administrator },
      }),
      args,
    );
  });
});

test("global version restore stays inside the release environment", () => {
  withEnvironment(previewEnvironment, () => {
    for (const draft of [true, false]) {
      assert.throws(
        () =>
          requireAdministratorToRestoreGlobalVersion({
            args: { draft },
            operation: "restoreVersion",
            req: { context: {}, t: translate, user: administrator },
          }),
        { status: 403 },
      );
    }
  });

  withEnvironment(productionEnvironment, () => {
    for (const draft of [true, false]) {
      const args = { draft };
      assert.equal(
        requireAdministratorToRestoreGlobalVersion({
          args,
          operation: "restoreVersion",
          req: { context: {}, t: translate, user: administrator },
        }),
        args,
      );
    }
  });
});

test("collection restore-as-draft remains a draft through beforeChange", () => {
  withEnvironment(previewEnvironment, () => {
    const args = { draft: true };
    const req = { context: {}, query: {}, t: translate, user: editor };

    requireAdministratorToRestoreCollectionVersion({
      args,
      operation: "restoreVersion",
      req,
    });

    const restoredVersion = { _status: "published" };
    assert.equal(
      requireAdministratorToPublishCollection({ data: restoredVersion, req }),
      restoredVersion,
    );
  });
});

function withEnvironment(environment, callback) {
  const keys = [
    "BLOB_PUBLIC_HOSTNAME",
    "BLOB_READ_WRITE_TOKEN",
    "CMS_ALLOW_LOCAL_RELEASES",
    "DATABASE_URL",
    "VERCEL",
    "VERCEL_ENV",
  ];
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));

  for (const key of keys) {
    const value = environment[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }

  try {
    return callback();
  } finally {
    for (const key of keys) {
      const value = previous[key];
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}
