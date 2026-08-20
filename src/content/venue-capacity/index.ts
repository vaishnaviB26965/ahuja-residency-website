import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type VenueCapacityContent = LocalizedShape<typeof englishContent>;

const japaneseContent: VenueCapacityContent = japaneseContentJson;
const contentByLocale: LocalizedContent<VenueCapacityContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getVenueCapacityContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
