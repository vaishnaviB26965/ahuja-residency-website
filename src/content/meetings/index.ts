import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type MeetingsContent = LocalizedShape<typeof englishContent>;

const japaneseContent: MeetingsContent = japaneseContentJson;
const contentByLocale: LocalizedContent<MeetingsContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getMeetingsContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
