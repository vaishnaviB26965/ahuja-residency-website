import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type FaqsContent = LocalizedShape<typeof englishContent>;

const japaneseContent: FaqsContent = japaneseContentJson;
const contentByLocale: LocalizedContent<FaqsContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getFaqsContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
