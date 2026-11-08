/** Real HTTP publication checks. This runner refuses shared or hosted databases. */
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { getPayload } from "payload";
import config from "../src/payload.config";
import {
  pageEditorDefinitions,
  pageEditorKeys,
  pageEditorSlug,
  type PageEditorKey,
} from "../src/cms/page-editor-schema.ts";

const database = new URL(process.env.DATABASE_URL ?? "");
const origin = new URL(process.env.CMS_CHECK_ORIGIN ?? "http://localhost:3000");
if (
  process.env.VERCEL ||
  process.env.BLOB_READ_WRITE_TOKEN ||
  process.env.CMS_ALLOW_LOCAL_RELEASES !== "1" ||
  !["localhost", "127.0.0.1", "[::1]"].includes(database.hostname) ||
  database.port !== "5433" ||
  database.pathname !== "/ahuja_residences" ||
  !["localhost", "127.0.0.1"].includes(origin.hostname) ||
  origin.protocol !== "http:"
)
  throw new Error("Use only the opted-in isolated loopback CMS fixture.");

const headingFields: Record<PageEditorKey, string> = {
  home: "introduction.search.checkInLabel",
  about: "redesign.storyTitle",
  contact: "hero.title",
  "managed-housing": "redesign.hero.title",
  "hospitality-services": "hero.title",
  partner: "hero.title",
  asagao: "hero.title",
  banquets: "hero.title",
  "cafe-breeze": "hero.title",
  "food-beverages": "redesign.description",
  meetings: "hero.title",
  "restaurants-banquet": "redesign.title",
  "event-locations": "locations.newDelhi.heroTitle",
  "destination-gurugram": "title",
  "whistleblower-policy": "hero.title",
  "blog-page": "redesign.title",
  "news-page": "title",
  "property-listings": "hotels.title",
  "property-search": "redesign.allStays",
  gallery: "gallery.title",
  help: "title",
  "status-pages": "thankYou.redesign.title",
  "venue-capacity": "redesign.title",
  "web-story-archive": "title",
};
function read(value: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce((v, key) => (v as Record<string, unknown>)[key], value);
}
function set(
  value: Record<string, unknown>,
  path: string,
  replacement: unknown,
) {
  const parts = path.split(".");
  parts
    .slice(0, -1)
    .reduce((v, key) => v[key] as Record<string, unknown>, value)[
    parts.at(-1)!
  ] = replacement;
}
const payload = await getPayload({ config });
const users: number[] = [];
const tokens: Record<string, string> = {};
async function request(
  path: string,
  role?: string,
  method = "GET",
  data?: unknown,
  bypass?: string,
) {
  return fetch(new URL(path, origin), {
    method,
    redirect: "manual",
    headers: {
      "Content-Type": "application/json",
      Origin: origin.origin,
      Cookie: [role ? `payload-token=${tokens[role]}` : "", bypass]
        .filter(Boolean)
        .join("; "),
    },
    ...(data ? { body: JSON.stringify(data) } : {}),
  });
}
async function json(response: Response) {
  assert.ok(
    response.ok,
    `${response.status}: ${await response.clone().text()}`,
  );
  return response.json();
}
async function html(path: string, role?: string, bypass?: string) {
  const response = await request(path, role, "GET", undefined, bypass);
  assert.equal(response.status, 200, path);
  return response.text();
}

try {
  for (const role of ["administrator", "editor"] as const) {
    const email = `page-cms-${randomUUID()}@example.invalid`,
      password = randomUUID() + randomUUID();
    users.push(
      (
        await payload.create({
          collection: "users",
          overrideAccess: true,
          data: { email, password, role },
        })
      ).id,
    );
    tokens[role] = (
      await json(
        await request("/api/users/login", undefined, "POST", {
          email,
          password,
        }),
      )
    ).token;
  }
  const media = await json(
    await request("/api/media?limit=2&depth=0", "administrator"),
  );
  for (const key of process.env.CMS_CHECK_JAPANESE_ONLY === "1"
    ? []
    : pageEditorKeys) {
    const api = `/api/globals/${pageEditorSlug(key)}?locale=en&depth=0`;
    const jaApi = api.replace("locale=en", "locale=ja");
    const original = await json(await request(api, "administrator"));
    const japanese = await json(await request(jaApi, "administrator"));
    assert.equal(original._status, "published", key);
    const changed = structuredClone(original);
    const marker = `CMS page verification ${randomUUID()}`;
    const heading = headingFields[key],
      path = pageEditorDefinitions[key].path;
    set(changed, heading, marker);
    const imagePath = (
      {
        about: "redesign.historyImage",
        contact: "office.image",
        "managed-housing": "redesign.hero.image",
        "food-beverages": "redesign.heroImage",
        "restaurants-banquet": "redesign.gallery.0.image",
      } as Partial<Record<PageEditorKey, string>>
    )[key];
    const replacement = media.docs.find(
      (m: { id: number }) => !imagePath || m.id !== read(original, imagePath),
    );
    if (imagePath) set(changed, imagePath, replacement.id);
    try {
      assert.equal(
        (await request(api)).status,
        403,
        "Anonymous global reads stay protected.",
      );
      if (key === "help") {
        const invalid = structuredClone(original);
        invalid.routes[0].href = "javascript:alert(1)";
        assert.equal(
          (
            await request(api, "administrator", "POST", {
              ...invalid,
              _status: "published",
            })
          ).status,
          400,
        );
      }
      if (key === "cafe-breeze") {
        const incomplete = structuredClone(original);
        incomplete.features[0].image = null;
        assert.equal(
          (
            await request(api, "administrator", "POST", {
              ...incomplete,
              _status: "published",
            })
          ).status,
          400,
        );
      }
      await json(
        await request(`${api}&draft=true`, "editor", "POST", {
          ...changed,
          _status: "draft",
        }),
      );
      const draft = await json(await request(`${api}&draft=true`, "editor"));
      assert.equal(read(draft, heading), marker);
      assert.equal(
        (await html(path)).includes(marker),
        false,
        `${key}: drafts must remain private.`,
      );
      const preview = await request(
        `/api/preview?${new URLSearchParams({ path })}`,
        "editor",
      );
      assert.equal(preview.status, 307, `${key}: preview entry`);
      assert.equal(preview.headers.get("location"), path);
      const bypass = preview.headers
        .getSetCookie()
        .find((c) => c.startsWith("__prerender_bypass="))
        ?.split(";")[0];
      assert.ok(bypass, key);
      assert.ok(
        (await html(path, "editor", bypass)).includes(`>${marker}<`),
        `${key}: preview must render the edited heading.`,
      );
      assert.equal(
        (await html(path, undefined, bypass)).includes(marker),
        false,
        `${key}: a preview cookie is insufficient without login.`,
      );
      assert.equal(
        (
          await request(api, "editor", "POST", {
            ...draft,
            _status: "published",
          })
        ).status,
        403,
        `${key}: draft-only editors cannot publish.`,
      );
      await json(
        await request(api, "administrator", "POST", {
          ...draft,
          _status: "published",
        }),
      );
      const publishedHtml = await html(path);
      assert.ok(
        publishedHtml.includes(`>${marker}<`),
        `${key}: publication must reach the guest page.`,
      );
      if (imagePath) {
        const published = await json(
          await request(api.replace("depth=0", "depth=1"), "administrator"),
        );
        const image = read(published, imagePath) as { url: string };
        assert.ok(
          publishedHtml.includes(encodeURIComponent(image.url)) ||
            publishedHtml.includes(image.url),
          `${key}: selected image must reach the guest page.`,
        );
        assert.equal(
          read(await json(await request(jaApi, "administrator")), imagePath),
          replacement.id,
          `${key}: image relationships are shared.`,
        );
      }
      assert.equal(
        read(await json(await request(jaApi, "administrator")), heading),
        read(japanese, heading),
        `${key}: Japanese copy must be preserved.`,
      );
      await json(
        await request(api, "administrator", "POST", { _status: "draft" }),
      );
      assert.equal(
        (await request(path)).status,
        404,
        `${key}: unpublished page copy must fail closed.`,
      );
      await json(
        await request(api, "administrator", "POST", {
          ...original,
          _status: "published",
        }),
      );
      assert.equal(
        (await html(path)).includes(marker),
        false,
        `${key}: original content restored.`,
      );
    } finally {
      await json(
        await request(api, "administrator", "POST", {
          ...original,
          _status: "published",
        }),
      );
    }
    console.log(
      `${key}: Save Draft, private Preview, administrator Publish, text/image rendering, locale independence, unpublish and restore passed.`,
    );
  }
  for (const key of pageEditorKeys.filter(
    (key) => key !== "web-story-archive",
  )) {
    const api = `/api/globals/${pageEditorSlug(key)}?locale=ja&depth=0`;
    const original = await json(await request(api, "administrator"));
    const english = await json(
      await request(api.replace("locale=ja", "locale=en"), "administrator"),
    );
    const changed = structuredClone(original);
    const marker = `日本語の編集確認 ${randomUUID()}`,
      heading = headingFields[key];
    const path = `/ja${pageEditorDefinitions[key].path}`;
    set(changed, heading, marker);
    try {
      await json(
        await request(`${api}&draft=true`, "editor", "POST", {
          ...changed,
          _status: "draft",
        }),
      );
      assert.equal((await html(path)).includes(marker), false);
      const preview = await request(
        `/api/preview?${new URLSearchParams({ path })}`,
        "editor",
      );
      assert.equal(preview.status, 307);
      const bypass = preview.headers
        .getSetCookie()
        .find((c) => c.startsWith("__prerender_bypass="))
        ?.split(";")[0];
      assert.ok(bypass);
      assert.ok(
        (await html(path, "editor", bypass)).includes(`>${marker}<`),
        `${key}: Japanese saved draft preview.`,
      );
      await json(
        await request(api, "administrator", "POST", {
          ...changed,
          _status: "published",
        }),
      );
      assert.ok(
        (await html(path)).includes(`>${marker}<`),
        `${key}: Japanese public text.`,
      );
      assert.equal(
        read(
          await json(
            await request(
              api.replace("locale=ja", "locale=en"),
              "administrator",
            ),
          ),
          heading,
        ),
        read(english, heading),
        `${key}: English copy is independent.`,
      );
    } finally {
      await json(
        await request(api, "administrator", "POST", {
          ...original,
          _status: "published",
        }),
      );
    }
    console.log(
      `${key}: Japanese draft, preview, publication, English independence and restore passed.`,
    );
  }
  const homeApi = "/api/globals/homepage?locale=en&depth=0";
  const japaneseHomeApi = homeApi.replace("locale=en", "locale=ja");
  const originalHome = await json(await request(homeApi, "administrator"));
  const originalJapaneseHome = await json(
    await request(japaneseHomeApi, "administrator"),
  );
  const marker = `New bilingual slide ${randomUUID()}`;
  const newSlide = {
    ...originalHome.hero.slides[0],
    title: marker,
    id: undefined,
  };
  const changedHome = {
    ...originalHome,
    hero: {
      ...originalHome.hero,
      slides: [...originalHome.hero.slides.slice(0, 4), newSlide],
    },
  };
  try {
    assert.equal(
      (
        await request(homeApi, "administrator", "POST", {
          ...changedHome,
          _status: "published",
        })
      ).status,
      400,
      "A new shared row without Japanese copy must not be published.",
    );
    assert.equal(
      (await json(await request(homeApi, "administrator"))).hero.slides.length,
      originalHome.hero.slides.length,
      "Rejected publication must roll back the main row.",
    );
    assert.equal((await html("/ja/")).includes(marker), false);
    await json(
      await request(`${homeApi}&draft=true`, "editor", "POST", {
        ...changedHome,
        _status: "draft",
      }),
    );
    const japaneseDraft = await json(
      await request(`${japaneseHomeApi}&draft=true`, "editor"),
    );
    const last = japaneseDraft.hero.slides.at(-1);
    last.title = "新しいスライドの確認";
    last.description = originalJapaneseHome.hero.slides[0].description;
    await json(
      await request(`${japaneseHomeApi}&draft=true`, "editor", "POST", {
        ...japaneseDraft,
        _status: "draft",
      }),
    );
    await json(
      await request(japaneseHomeApi, "administrator", "POST", {
        ...japaneseDraft,
        _status: "published",
      }),
    );
    assert.equal(
      (await json(await request(homeApi, "administrator"))).hero.slides.at(-1)
        .title,
      marker,
    );
    assert.equal(
      (
        await json(await request(japaneseHomeApi, "administrator"))
      ).hero.slides.at(-1).title,
      last.title,
    );
    assert.equal((await request("/")).status, 200);
    assert.equal((await request("/ja/")).status, 200);
  } finally {
    await json(
      await request(`${homeApi}&draft=true`, "administrator", "POST", {
        ...originalHome,
        _status: "draft",
      }),
    );
    await json(
      await request(`${japaneseHomeApi}&draft=true`, "administrator", "POST", {
        ...originalJapaneseHome,
        _status: "draft",
      }),
    );
    const restored = await json(
      await request(`${homeApi}&draft=true`, "administrator"),
    );
    await json(
      await request(homeApi, "administrator", "POST", {
        ...restored,
        _status: "published",
      }),
    );
  }
  console.log(
    "New shared rows: missing translation rejected atomically; completing both language drafts enables publication and restoration.",
  );
} finally {
  for (const id of users)
    await payload.delete({ collection: "users", id, overrideAccess: true });
  await payload.destroy();
}
