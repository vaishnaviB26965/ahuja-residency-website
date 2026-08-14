import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type HomeContent = LocalizedShape<typeof englishContent>;

const japaneseContent: HomeContent = japaneseContentJson;
const contentByLocale: LocalizedContent<HomeContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getHomeContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
