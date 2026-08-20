import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type PropertySearchContent = LocalizedShape<typeof englishContent>;

const japaneseContent: PropertySearchContent = japaneseContentJson;
const contentByLocale: LocalizedContent<PropertySearchContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getPropertySearchContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
