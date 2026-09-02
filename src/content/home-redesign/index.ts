import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type HomeRedesignContent = LocalizedShape<typeof englishContent>;

const japaneseContent: HomeRedesignContent = japaneseContentJson;
const contentByLocale: LocalizedContent<HomeRedesignContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getHomeRedesignContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
