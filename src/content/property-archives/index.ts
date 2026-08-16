import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type PropertyArchivesContent = LocalizedShape<typeof englishContent>;

const japaneseContent: PropertyArchivesContent = japaneseContentJson;
const contentByLocale: LocalizedContent<PropertyArchivesContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getPropertyArchivesContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
