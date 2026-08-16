import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishPreviews from "./en.json";
import japanesePreviewsJson from "./ja.json";

export type BlogPreview = LocalizedShape<(typeof englishPreviews)[number]>;

const japanesePreviews: BlogPreview[] = japanesePreviewsJson;
const previewsByLocale: LocalizedContent<readonly BlogPreview[]> = {
  en: englishPreviews,
  ja: japanesePreviews,
};

export function getBlogPreviews(locale: Locale) {
  return getLocalizedContent(previewsByLocale, locale);
}
