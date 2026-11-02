import "server-only";

import { unstable_cache } from "next/cache";
import { cache } from "react";
import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import { mapCmsTeamMember } from "@/cms/team-data";
import { TEAM_CACHE_TAG } from "@/cms/team-revalidation";
import type { Locale } from "@/i18n/locales";

async function queryTeamFromPayload(locale: Locale, user?: Awaited<ReturnType<typeof getCmsPreviewUser>>) {
  const payload = await getCmsPayload();
  const result = await payload.find({
    collection: "team-members",
    depth: 1,
    draft: Boolean(user),
    fallbackLocale: false,
    limit: 0,
    locale,
    overrideAccess: Boolean(user),
    pagination: false,
    sort: ["sortOrder", "id"],
    user,
  });
  return result.docs.flatMap((doc) => {
    const member = mapCmsTeamMember(doc);
    return member ? [member] : [];
  });
}

const queryPublishedTeam = unstable_cache(
  (locale: Locale) => queryTeamFromPayload(locale),
  [TEAM_CACHE_TAG, process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_URL ?? "local"],
  { revalidate: false, tags: [TEAM_CACHE_TAG] },
);

export const queryTeamMembers = cache(async (locale: Locale) => {
  const user = await getCmsPreviewUser();
  return user || !isProductionDeployment()
    ? queryTeamFromPayload(locale, user)
    : queryPublishedTeam(locale);
});
