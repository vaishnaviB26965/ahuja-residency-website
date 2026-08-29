import "server-only";

import { unstable_cache } from "next/cache";
import { draftMode, headers } from "next/headers";

import { getCmsPayload } from "@/cms/get-payload";
import {
  mapCmsResourcePage,
  type PublicResourcePage,
} from "@/cms/resource-page-data";
import { RESOURCE_PAGES_CACHE_TAG } from "@/cms/resource-page-revalidation";
import type { ResourcePageKey } from "@/cms/resource-page-routes";
import type { Locale } from "@/i18n/locales";

function getCacheScope(
  environment: Readonly<Record<string, string | undefined>> = process.env,
) {
  return environment.VERCEL_DEPLOYMENT_ID ?? environment.VERCEL_URL ?? "local";
}

const queryCachedPublishedResourcePage = unstable_cache(
  async (
    locale: Locale,
    pageKey: ResourcePageKey,
  ): Promise<PublicResourcePage | undefined> => {
    const payload = await getCmsPayload();
    const result = await payload.find({
      collection: "pages",
      depth: 1,
      draft: false,
      fallbackLocale: false,
      limit: 1,
      locale,
      overrideAccess: false,
      pagination: false,
      where: { pageKey: { equals: pageKey } },
    });
    const document = result.docs[0];
    return document ? mapCmsResourcePage(document) : undefined;
  },
  [RESOURCE_PAGES_CACHE_TAG, getCacheScope()],
  { revalidate: false, tags: [RESOURCE_PAGES_CACHE_TAG] },
);

export function queryPublishedResourcePage(
  locale: Locale,
  pageKey: ResourcePageKey,
) {
  return queryCachedPublishedResourcePage(locale, pageKey);
}

export type DraftResourcePageResult =
  | { mode: "inactive" }
  | { data: PublicResourcePage | undefined; mode: "preview" };

export async function queryDraftResourcePage(
  locale: Locale,
  pageKey: ResourcePageKey,
): Promise<DraftResourcePageResult> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return { mode: "inactive" };

  const payload = await getCmsPayload();
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) return { mode: "inactive" };

  const result = await payload.find({
    collection: "pages",
    depth: 1,
    draft: true,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: true,
    pagination: false,
    user,
    where: { pageKey: { equals: pageKey } },
  });
  const document = result.docs[0];
  return {
    data: document ? mapCmsResourcePage(document) : undefined,
    mode: "preview",
  };
}

export async function queryResourcePage(
  locale: Locale,
  pageKey: ResourcePageKey,
) {
  const preview = await queryDraftResourcePage(locale, pageKey);
  return preview.mode === "preview"
    ? preview.data
    : queryPublishedResourcePage(locale, pageKey);
}
