import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type ContactContent = LocalizedShape<typeof englishContent>;

const japaneseContent: ContactContent = japaneseContentJson;
const contentByLocale: LocalizedContent<ContactContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getContactContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
