import { locales } from "../i18n/locales.ts";
import { localizedPath } from "../i18n/public-urls.mjs";

export const TEAM_CACHE_TAG = "team-members";

export function getAllTeamRevalidationPaths() {
  return locales.flatMap((locale) =>
    ["/our-team/", "/about-us/", "/partner-with-us/"].map((path) => localizedPath(path, locale)),
  );
}
