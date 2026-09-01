import "server-only";

import { unstable_cache } from "next/cache";
import { draftMode, headers } from "next/headers";

import { getCmsPayload } from "@/cms/get-payload";
import {
  mapCmsWebStory,
  type PublicWebStory,
} from "@/cms/web-story-data";
import { WEB_STORIES_CACHE_TAG } from "@/cms/web-story-revalidation";

function getWebStoryCacheScope(
  environment: Readonly<Record<string, string | undefined>> = process.env,
) {
  return environment.VERCEL_DEPLOYMENT_ID ?? environment.VERCEL_URL ?? "local";
}

const queryCachedPublishedWebStories = unstable_cache(
  async (slugs: string[]): Promise<PublicWebStory[]> => {
    const payload = await getCmsPayload();
    const result = await payload.find({
      collection: "web-stories",
      depth: 1,
      draft: false,
      fallbackLocale: false,
      limit: 100,
      locale: "en",
      overrideAccess: false,
      pagination: false,
      sort: "sortOrder",
      where: { slug: { in: slugs } },
    });

    return result.docs.map(mapCmsWebStory);
  },
  [WEB_STORIES_CACHE_TAG, getWebStoryCacheScope()],
  { revalidate: false, tags: [WEB_STORIES_CACHE_TAG] },
);

export function queryPublishedWebStories(slugs: readonly string[]) {
  if (slugs.length === 0) return Promise.resolve([]);
  return queryCachedPublishedWebStories([...slugs]);
}

export async function queryPublishedWebStory(slug: string) {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "web-stories",
    depth: 1,
    draft: false,
    fallbackLocale: false,
    limit: 1,
    locale: "en",
    overrideAccess: false,
    pagination: false,
    where: { slug: { equals: slug } },
  });
  const document = result.docs[0];
  return document ? mapCmsWebStory(document) : undefined;
}

export type DraftWebStoryResult =
  | { mode: "inactive" }
  | { data: PublicWebStory | undefined; mode: "preview" };

export async function queryDraftWebStory(
  slug: string,
): Promise<DraftWebStoryResult> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return { mode: "inactive" };

  const payload = await getCmsPayload();
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) return { mode: "inactive" };

  const result = await payload.find({
    collection: "web-stories",
    depth: 1,
    draft: true,
    fallbackLocale: false,
    limit: 1,
    locale: "en",
    overrideAccess: true,
    pagination: false,
    user,
    where: { slug: { equals: slug } },
  });
  const document = result.docs[0];

  return {
    data: document ? mapCmsWebStory(document) : undefined,
    mode: "preview",
  };
}

export async function queryWebStory(slug: string) {
  const preview = await queryDraftWebStory(slug);
  return preview.mode === "preview"
    ? preview.data
    : queryPublishedWebStory(slug);
}
