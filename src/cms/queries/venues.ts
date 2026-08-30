import "server-only";

import { unstable_cache } from "next/cache";
import { draftMode, headers } from "next/headers";

import { getCmsPayload } from "@/cms/get-payload";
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
    const payload = await getCmsPayload();
    const result = await payload.find({
      collection: "venues",
      depth: 1,
      draft: false,
      fallbackLocale: false,
      limit: 100,
      locale,
      overrideAccess: false,
      pagination: false,
      where: { key: { in: keys } },
    });
    return result.docs.map(mapCmsVenue);
  },
  [VENUES_CACHE_TAG, getCacheScope()],
  { revalidate: false, tags: [VENUES_CACHE_TAG] },
);

async function queryDraftVenues(locale: Locale, keys: string[]) {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  const payload = await getCmsPayload();
  const { user } = await payload.auth({ headers: await headers() });
  if (!user) return null;

  const result = await payload.find({
    collection: "venues",
    depth: 1,
    draft: true,
    fallbackLocale: false,
    limit: 100,
    locale,
    overrideAccess: true,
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
    (await queryCachedPublishedVenues(locale, requested));
  const venueByKey = new Map(venues.map((venue) => [venue.key, venue]));
  return requested.flatMap((key) => {
    const venue = venueByKey.get(key);
    return venue ? [venue] : [];
  });
}
