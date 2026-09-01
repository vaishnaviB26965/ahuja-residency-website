import "server-only";

import { unstable_cache } from "next/cache";
import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import { mapCmsVenue, type PublicVenue } from "@/cms/venue-data";
import { VENUES_CACHE_TAG } from "@/cms/venue-revalidation";
import type { Locale } from "@/i18n/locales";

function getCacheScope(
  environment: Readonly<Record<string, string | undefined>> = process.env,
) {
  return environment.VERCEL_DEPLOYMENT_ID ?? environment.VERCEL_URL ?? "local";
}

const queryCachedPublishedVenues = unstable_cache(
  async (locale: Locale, keys: string[]): Promise<PublicVenue[]> => {
    return queryVenuesFromPayload(locale, keys, false);
  },
  [VENUES_CACHE_TAG, getCacheScope()],
  { revalidate: false, tags: [VENUES_CACHE_TAG] },
);

async function queryDraftVenues(locale: Locale, keys: string[]) {
  const user = await getCmsPreviewUser();
  if (!user) return null;
  return queryVenuesFromPayload(locale, keys, true, user);
}

async function queryVenuesFromPayload(
  locale: Locale,
  keys: string[],
  draft: boolean,
  user?: Awaited<ReturnType<typeof getCmsPreviewUser>>,
) {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "venues",
    depth: 1,
    draft,
    fallbackLocale: false,
    limit: 100,
    locale,
    overrideAccess: Boolean(user),
    pagination: false,
    user,
    where: { key: { in: keys } },
  });
  return result.docs.map(mapCmsVenue);
}

export async function queryVenues(locale: Locale, keys: readonly string[]) {
  if (keys.length === 0) return [];

  const requested = [...new Set(keys)];
  const venues =
    (await queryDraftVenues(locale, requested)) ??
    (await (isProductionDeployment()
      ? queryCachedPublishedVenues(locale, requested)
      : queryVenuesFromPayload(locale, requested, false)));
  const venueByKey = new Map(venues.map((venue) => [venue.key, venue]));
  return requested.flatMap((key) => {
    const venue = venueByKey.get(key);
    return venue ? [venue] : [];
  });
}
