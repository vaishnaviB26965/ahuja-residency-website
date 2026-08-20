import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type FoodBeveragesContent = LocalizedShape<typeof englishContent>;

const japaneseContent: FoodBeveragesContent = japaneseContentJson;
const contentByLocale: LocalizedContent<FoodBeveragesContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getFoodBeveragesContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
