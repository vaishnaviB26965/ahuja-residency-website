import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type StatusPagesContent = LocalizedShape<typeof englishContent>;

const japaneseContent: StatusPagesContent = japaneseContentJson;
const contentByLocale: LocalizedContent<StatusPagesContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getStatusPagesContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
