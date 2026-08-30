import { locales } from "../i18n/locales.ts";
import { localizedPath } from "../i18n/public-urls.mjs";
import type { Venue } from "../payload-types.ts";

export const VENUES_CACHE_TAG = "venues";

const venuePaths = [
  "/restaurants-banquet/",
  "/food-beverages/",
  "/asagao/",
  "/cafe-breeze/",
  "/meetings/",
  "/banquets/",
  "/gurugram/",
  "/new-delhi/",
  "/pune/",
] as const;

export function getAllVenueRevalidationPaths() {
  return locales.flatMap((locale) =>
    venuePaths.map((path) => localizedPath(path, locale)),
  );
}

export function getVenueRevalidationPaths(
  venue: Pick<Venue, "_status">,
  previousVenue?: Pick<Venue, "_status">,
) {
  return venue._status === "published" || previousVenue?._status === "published"
    ? getAllVenueRevalidationPaths()
    : [];
}
