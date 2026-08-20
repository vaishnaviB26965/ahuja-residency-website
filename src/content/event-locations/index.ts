import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type EventLocationsContent = LocalizedShape<typeof englishContent>;

const japaneseContent: EventLocationsContent = japaneseContentJson;
const contentByLocale: LocalizedContent<EventLocationsContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getEventLocationsContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
