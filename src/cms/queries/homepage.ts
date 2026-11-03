import "server-only";

import { unstable_cache } from "next/cache";
import { notFound } from "next/navigation";
import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";
import { HOMEPAGE_CACHE_TAG, mapCmsHomepage } from "@/cms/homepage-data";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import type { Locale } from "@/i18n/locales";

async function queryHomepageFromPayload(locale: Locale, user?: Awaited<ReturnType<typeof getCmsPreviewUser>>) {
  const payload = await getCmsPayload();
  const document = await payload.findGlobal({
    slug: "homepage", locale, fallbackLocale: false, depth: 1,
    draft: Boolean(user), overrideAccess: true, user,
  });
  if (!user && document._status !== "published") notFound();
  return mapCmsHomepage(document);
}

const queryPublishedHomepage = unstable_cache(
  (locale: Locale) => queryHomepageFromPayload(locale),
  [HOMEPAGE_CACHE_TAG, process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_URL ?? "local"],
  { revalidate: false, tags: [HOMEPAGE_CACHE_TAG] },
);

export async function queryHomepage(locale: Locale) {
  const user = await getCmsPreviewUser();
  return user || !isProductionDeployment() ? queryHomepageFromPayload(locale, user) : queryPublishedHomepage(locale);
}
