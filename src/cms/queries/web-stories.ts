import "server-only";

import { unstable_cache } from "next/cache";
import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import {
  mapCmsWebStory,
  mapCmsWebStoryCard,
  type PublicWebStory,
  type PublicWebStoryCard,
} from "@/cms/web-story-data";
import { WEB_STORIES_CACHE_TAG } from "@/cms/web-story-revalidation";
import type { User } from "@/payload-types";

function getWebStoryCacheScope(
  environment: Readonly<Record<string, string | undefined>> = process.env,
) {
  return environment.VERCEL_DEPLOYMENT_ID ?? environment.VERCEL_URL ?? "local";
}

const queryCachedPublishedWebStoryCards = unstable_cache(
  async (slugs: string[]): Promise<PublicWebStoryCard[]> => {
    return queryWebStoryCardsFromPayload(slugs, false);
  },
  [WEB_STORIES_CACHE_TAG, getWebStoryCacheScope()],
  { revalidate: false, tags: [WEB_STORIES_CACHE_TAG] },
);

export async function queryWebStoryCards(slugs: readonly string[]) {
  if (slugs.length === 0) return [];

  const requested = [...slugs];
  const user = await getCmsPreviewUser();
  if (user) return queryWebStoryCardsFromPayload(requested, true, user);

  return isProductionDeployment()
    ? queryCachedPublishedWebStoryCards(requested)
    : queryWebStoryCardsFromPayload(requested, false);
}

async function queryWebStoryCardsFromPayload(
  slugs: string[],
  draft: boolean,
  user?: User,
): Promise<PublicWebStoryCard[]> {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "web-stories",
    depth: 1,
    draft,
    fallbackLocale: false,
    limit: slugs.length,
    locale: "en",
    overrideAccess: Boolean(user),
    pagination: false,
    select: {
      posterImage: true,
      slug: true,
      title: true,
    },
    sort: "sortOrder",
    user,
    where: { slug: { in: slugs } },
  });

  return result.docs.map(mapCmsWebStoryCard);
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
  const user = await getCmsPreviewUser();
  if (!user) return { mode: "inactive" };
  const payload = await getCmsPayload();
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
