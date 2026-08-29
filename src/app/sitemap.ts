import type { MetadataRoute } from "next";

import { getUnpublishedPostPaths } from "@/cms/post-routes";
import { queryPublishedPostSlugs } from "@/cms/queries/post-publication";
import { queryPublishedProperties } from "@/cms/queries/property-publication";
import { getUnpublishedPropertyPaths } from "@/cms/property-routes";
import { publicLocales } from "@/i18n/locales";
import { readPublicPostSlugs } from "@/i18n/public-post-routes";
import { readPublicPropertyIdentities } from "@/i18n/public-property-routes";
import { readPublicRouteManifest } from "@/i18n/public-route-manifest.server.mjs";
import {
  localizedAbsoluteUrl,
  localizedAlternates,
} from "@/i18n/public-urls.mjs";

// Metadata routes are cached by default. Publication changes must be reflected
// immediately, and on-demand path revalidation does not purge this route on Vercel.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [routes, publicProperties, publicPostSlugs] = await Promise.all([
    readPublicRouteManifest(),
    readPublicPropertyIdentities(),
    readPublicPostSlugs(),
  ]);
  const [publishedProperties, publishedPosts] = await Promise.all([
    queryPublishedProperties(publicProperties),
    queryPublishedPostSlugs(publicPostSlugs),
  ]);
  const unpublishedPropertyPaths = new Set(
    getUnpublishedPropertyPaths(routes, publishedProperties),
  );
  const unpublishedPostPaths = new Set(
    getUnpublishedPostPaths(routes, publishedPosts),
  );

  return routes
    .filter(
      ({ path, policy }) =>
        policy === "index" &&
        !unpublishedPropertyPaths.has(path) &&
        !unpublishedPostPaths.has(path),
    )
    .flatMap(({ path }) =>
      publicLocales.map((locale) => ({
        alternates: { languages: localizedAlternates(path, publicLocales) },
        url: localizedAbsoluteUrl(path, locale),
      })),
    );
}
