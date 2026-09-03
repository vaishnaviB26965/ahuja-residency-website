import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type HelpContent = LocalizedShape<typeof englishContent>;

const japaneseContent: HelpContent = japaneseContentJson;
const contentByLocale: LocalizedContent<HelpContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getHelpContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
