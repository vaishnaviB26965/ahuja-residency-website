import type { MetadataRoute } from "next";

import { getUnpublishedCmsPropertyPaths } from "@/cms/property-ownership";
import { queryPublishedCmsOwnedProperties } from "@/cms/queries/property-publication";
import { publicLocales } from "@/i18n/locales";
import { readPublicRouteManifest } from "@/i18n/public-route-manifest.server.mjs";
import {
  localizedAbsoluteUrl,
  localizedAlternates,
} from "@/i18n/public-urls.mjs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [routes, publishedCmsProperties] = await Promise.all([
    readPublicRouteManifest(),
    queryPublishedCmsOwnedProperties(),
  ]);
  const unpublishedCmsPaths = new Set(
    getUnpublishedCmsPropertyPaths(publishedCmsProperties),
  );

  return routes
    .filter(
      ({ path, policy }) =>
        policy === "index" && !unpublishedCmsPaths.has(path),
    )
    .flatMap(({ path }) =>
      publicLocales.map((locale) => ({
        alternates: { languages: localizedAlternates(path, publicLocales) },
        url: localizedAbsoluteUrl(path, locale),
      })),
    );
}
