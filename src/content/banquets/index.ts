import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type BanquetsContent = LocalizedShape<typeof englishContent>;

const japaneseContent: BanquetsContent = japaneseContentJson;
const contentByLocale: LocalizedContent<BanquetsContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getBanquetsContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
