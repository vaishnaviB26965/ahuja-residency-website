import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type GurugramDestinationContent = LocalizedShape<
  typeof englishContent
>;

const japaneseContent: GurugramDestinationContent = japaneseContentJson;
const contentByLocale: LocalizedContent<GurugramDestinationContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getGurugramDestinationContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
