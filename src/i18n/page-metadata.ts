import type { Metadata } from "next";

import { publicLocales, type Locale } from "./locales";
import {
  localizedAbsoluteUrl,
  localizedAlternates,
  siteName,
  siteOrigin,
} from "./public-urls.mjs";

const openGraphLocales: Record<Locale, string> = {
  en: "en_IN",
  ja: "ja_JP",
};

export const metadataBase = new URL(siteOrigin);

export function getLocalizedPageMetadata({
  locale,
  metadata,
  path,
}: {
  locale: Locale;
  metadata: Metadata;
  path: string;
}): Metadata {
  const canonical = localizedAbsoluteUrl(path, locale);
  const alternateLocales = publicLocales
    .filter((candidate) => candidate !== locale)
    .map((candidate) => openGraphLocales[candidate]);

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical,
      languages: localizedAlternates(path, publicLocales),
    },
    openGraph: {
      description: metadata.description ?? undefined,
      siteName,
      title: metadata.title ?? undefined,
      ...metadata.openGraph,
      alternateLocale:
        alternateLocales.length > 0 ? alternateLocales : undefined,
      locale: openGraphLocales[locale],
      url: canonical,
    },
  };
}

export function getEnglishOnlyPageMetadata({
  metadata,
  path,
}: {
  metadata: Metadata;
  path: string;
}): Metadata {
  const canonical = localizedAbsoluteUrl(path, "en");

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      canonical,
      languages: { en: canonical, "x-default": canonical },
    },
    openGraph: {
      description: metadata.description ?? undefined,
      siteName,
      title: metadata.title ?? undefined,
      ...metadata.openGraph,
      locale: openGraphLocales.en,
      url: canonical,
    },
  };
}
