import type { MetadataRoute } from "next";

import { queryPublishedProperties } from "@/cms/queries/property-publication";
import { getUnpublishedPropertyPaths } from "@/cms/property-routes";
import { publicLocales } from "@/i18n/locales";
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
  const [routes, publicProperties] = await Promise.all([
    readPublicRouteManifest(),
    readPublicPropertyIdentities(),
  ]);
  const publishedProperties = await queryPublishedProperties(publicProperties);
  const unpublishedPropertyPaths = new Set(
    getUnpublishedPropertyPaths(routes, publishedProperties),
  );

  return routes
    .filter(
      ({ path, policy }) =>
        policy === "index" && !unpublishedPropertyPaths.has(path),
    )
    .flatMap(({ path }) =>
      publicLocales.map((locale) => ({
        alternates: { languages: localizedAlternates(path, publicLocales) },
        url: localizedAbsoluteUrl(path, locale),
      })),
    );
}
