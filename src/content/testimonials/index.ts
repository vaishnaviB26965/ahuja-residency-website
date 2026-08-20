import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type TestimonialsContent = LocalizedShape<typeof englishContent>;

const japaneseContent: TestimonialsContent = japaneseContentJson;
const contentByLocale: LocalizedContent<TestimonialsContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getTestimonialsContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
