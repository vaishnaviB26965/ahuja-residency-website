import type { MetadataRoute } from "next";

import { getUnpublishedPostPaths } from "@/cms/post-routes";
import { queryPublishedPostSlugs } from "@/cms/queries/post-publication";
import { queryPublishedProperties } from "@/cms/queries/property-publication";
import { getUnpublishedPropertyPaths } from "@/cms/property-routes";
import { queryPublishedResourcePageKeys } from "@/cms/queries/resource-page-publication";
import { getUnpublishedResourcePagePaths } from "@/cms/resource-page-routes";
import { queryPublishedWebStorySlugs } from "@/cms/queries/web-story-publication";
import { getUnpublishedWebStoryPaths } from "@/cms/web-story-routes";
import { publicLocales } from "@/i18n/locales";
import { readPublicPostSlugs } from "@/i18n/public-post-routes";
import { readPublicPropertyIdentities } from "@/i18n/public-property-routes";
import { readPublicRouteManifest } from "@/i18n/public-route-manifest.server.mjs";
import { readPublicWebStorySlugs } from "@/i18n/public-web-story-routes";
import {
  localizedAbsoluteUrl,
  localizedAlternates,
} from "@/i18n/public-urls.mjs";

// Metadata routes are cached by default. Publication changes must be reflected
// immediately, and on-demand path revalidation does not purge this route on Vercel.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [routes, publicProperties, publicPostSlugs, publicWebStorySlugs] = await Promise.all([
    readPublicRouteManifest(),
    readPublicPropertyIdentities(),
    readPublicPostSlugs(),
    readPublicWebStorySlugs(),
  ]);
  const [publishedProperties, publishedPosts, publishedResourcePages, publishedWebStories] = await Promise.all([
    queryPublishedProperties(publicProperties),
    queryPublishedPostSlugs(publicPostSlugs),
    queryPublishedResourcePageKeys(),
    queryPublishedWebStorySlugs(publicWebStorySlugs),
  ]);
  const unpublishedPropertyPaths = new Set(
    getUnpublishedPropertyPaths(routes, publishedProperties),
  );
  const unpublishedPostPaths = new Set(
    getUnpublishedPostPaths(routes, publishedPosts),
  );
  const unpublishedResourcePagePaths = new Set(
    getUnpublishedResourcePagePaths(routes, publishedResourcePages),
  );
  const unpublishedWebStoryPaths = new Set(
    getUnpublishedWebStoryPaths(routes, publishedWebStories),
  );

  return routes
    .filter(
      ({ path, policy }) =>
        (policy === "index" || policy === "index-en") &&
        !unpublishedPropertyPaths.has(path) &&
        !unpublishedPostPaths.has(path) &&
        !unpublishedResourcePagePaths.has(path) &&
        !unpublishedWebStoryPaths.has(path),
    )
    .flatMap(({ path, policy }) => {
      const locales = policy === "index-en" ? (["en"] as const) : publicLocales;
      return locales.map((locale) => ({
          alternates: { languages: localizedAlternates(path, locales) },
          url: localizedAbsoluteUrl(path, locale),
        }));
    });
}
