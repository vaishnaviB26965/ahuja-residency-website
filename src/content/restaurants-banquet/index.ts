import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type RestaurantsBanquetContent = LocalizedShape<typeof englishContent>;

const japaneseContent: RestaurantsBanquetContent = japaneseContentJson;
const contentByLocale: LocalizedContent<RestaurantsBanquetContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getRestaurantsBanquetContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
