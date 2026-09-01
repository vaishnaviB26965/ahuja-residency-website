import "server-only";

import { unstable_cache } from "next/cache";
import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";
import { mapCmsPost, type PublicPost } from "@/cms/post-data";
import { POSTS_CACHE_TAG } from "@/cms/post-revalidation";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import type { Locale } from "@/i18n/locales";
import type { Post, User } from "@/payload-types";

function getPostsCacheScope(
  environment: Readonly<Record<string, string | undefined>> = process.env,
) {
  return environment.VERCEL_DEPLOYMENT_ID ?? environment.VERCEL_URL ?? "local";
}

const queryCachedPublishedPosts = unstable_cache(
  async (
    locale: Locale,
    postType: Post["postType"],
    slugs: string[],
  ): Promise<PublicPost[]> => {
    return queryPostsFromPayload(locale, postType, slugs, false);
  },
  [POSTS_CACHE_TAG, getPostsCacheScope()],
  { revalidate: false, tags: [POSTS_CACHE_TAG] },
);

export async function queryPosts(
  locale: Locale,
  postType: Post["postType"],
  slugs: readonly string[],
) {
  if (slugs.length === 0) return [];

  const requested = [...slugs];
  const user = await getCmsPreviewUser();
  if (user) {
    return queryPostsFromPayload(locale, postType, requested, true, user);
  }

  return isProductionDeployment()
    ? queryCachedPublishedPosts(locale, postType, requested)
    : queryPostsFromPayload(locale, postType, requested, false);
}

async function queryPostsFromPayload(
  locale: Locale,
  postType: Post["postType"],
  slugs: string[],
  draft: boolean,
  user?: User,
): Promise<PublicPost[]> {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "posts",
    depth: 1,
    draft,
    fallbackLocale: false,
    limit: 1000,
    locale,
    overrideAccess: Boolean(user),
    pagination: false,
    sort: "-publishedAt",
    user,
    where: {
      and: [
        { postType: { equals: postType } },
        { slug: { in: slugs } },
      ],
    },
  });

  return result.docs.map(mapCmsPost);
}

export async function queryPublishedPost(
  locale: Locale,
  slug: string,
): Promise<PublicPost | undefined> {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "posts",
    depth: 1,
    draft: false,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: false,
    pagination: false,
    where: { slug: { equals: slug } },
  });

  const document = result.docs[0];
  return document ? mapCmsPost(document) : undefined;
}

export type DraftPostResult =
  | { mode: "inactive" }
  | { data: PublicPost | undefined; mode: "preview" };

export async function queryDraftPost(
  locale: Locale,
  slug: string,
): Promise<DraftPostResult> {
  const user = await getCmsPreviewUser();
  if (!user) return { mode: "inactive" };
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "posts",
    depth: 1,
    draft: true,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: true,
    pagination: false,
    user,
    where: { slug: { equals: slug } },
  });
  const document = result.docs[0];

  return {
    data: document ? mapCmsPost(document) : undefined,
    mode: "preview",
  };
}
