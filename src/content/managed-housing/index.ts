import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type ManagedHousingContent = LocalizedShape<typeof englishContent>;

const japaneseContent: ManagedHousingContent = japaneseContentJson;
const contentByLocale: LocalizedContent<ManagedHousingContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getManagedHousingContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
