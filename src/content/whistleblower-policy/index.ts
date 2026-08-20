import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type WhistleblowerPolicyContent = LocalizedShape<typeof englishContent>;

const japaneseContent: WhistleblowerPolicyContent = japaneseContentJson;
const contentByLocale: LocalizedContent<WhistleblowerPolicyContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getWhistleblowerPolicyContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
