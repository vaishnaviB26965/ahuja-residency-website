import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type GalleryContent = LocalizedShape<typeof englishContent>;

const japaneseContent: GalleryContent = japaneseContentJson;
const contentByLocale: LocalizedContent<GalleryContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getGalleryContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
