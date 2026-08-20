import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishContent from "./en.json";
import japaneseContentJson from "./ja.json";

export type HospitalityServicesContent = LocalizedShape<typeof englishContent>;

const japaneseContent: HospitalityServicesContent = japaneseContentJson;
const contentByLocale: LocalizedContent<HospitalityServicesContent> = {
  en: englishContent,
  ja: japaneseContent,
};

export function getHospitalityServicesContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}
