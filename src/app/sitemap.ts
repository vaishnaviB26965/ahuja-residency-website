import type { MetadataRoute } from "next";

import { publicLocales } from "@/i18n/locales";
import { readPublicRouteManifest } from "@/i18n/public-route-manifest.server.mjs";
import {
  localizedAbsoluteUrl,
  localizedAlternates,
} from "@/i18n/public-urls.mjs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = await readPublicRouteManifest();

  return routes
    .filter(({ policy }) => policy === "index")
    .flatMap(({ path }) =>
      publicLocales.map((locale) => ({
        alternates: { languages: localizedAlternates(path, publicLocales) },
        url: localizedAbsoluteUrl(path, locale),
      })),
    );
}
