import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type BlogPageContent = LocalizedShape<typeof englishContent>;

const japaneseContent: BlogPageContent = japaneseContentJson;
const contentByLocale: LocalizedContent<BlogPageContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getBlogPageContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
