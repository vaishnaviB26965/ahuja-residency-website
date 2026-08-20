import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type CafeBreezeContent = LocalizedShape<typeof englishContent>;

const japaneseContent: CafeBreezeContent = japaneseContentJson;
const contentByLocale: LocalizedContent<CafeBreezeContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getCafeBreezeContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
