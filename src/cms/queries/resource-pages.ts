import "server-only";

import { unstable_cache } from "next/cache";
import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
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
    return queryResourcePageFromPayload(locale, pageKey, false);
  },
  [RESOURCE_PAGES_CACHE_TAG, getCacheScope()],
  { revalidate: false, tags: [RESOURCE_PAGES_CACHE_TAG] },
);

export function queryPublishedResourcePage(
  locale: Locale,
  pageKey: ResourcePageKey,
) {
  return isProductionDeployment()
    ? queryCachedPublishedResourcePage(locale, pageKey)
    : queryResourcePageFromPayload(locale, pageKey, false);
}

async function queryResourcePageFromPayload(
  locale: Locale,
  pageKey: ResourcePageKey,
  draft: boolean,
  user?: Awaited<ReturnType<typeof getCmsPreviewUser>>,
): Promise<PublicResourcePage | undefined> {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "pages",
    depth: pageKey === "long-stays" ? 2 : 1,
    draft,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: Boolean(user),
    pagination: false,
    user,
    where: { pageKey: { equals: pageKey } },
  });
  const document = result.docs[0];
  return document ? mapCmsResourcePage(document) : undefined;
}

export type DraftResourcePageResult =
  | { mode: "inactive" }
  | { data: PublicResourcePage | undefined; mode: "preview" };

export async function queryDraftResourcePage(
  locale: Locale,
  pageKey: ResourcePageKey,
): Promise<DraftResourcePageResult> {
  const user = await getCmsPreviewUser();
  if (!user) return { mode: "inactive" };
  return {
    data: await queryResourcePageFromPayload(locale, pageKey, true, user),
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
