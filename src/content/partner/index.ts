import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type PartnerContent = LocalizedShape<typeof englishContent>;

const japaneseContent: PartnerContent = japaneseContentJson;
const contentByLocale: LocalizedContent<PartnerContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getPartnerContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
