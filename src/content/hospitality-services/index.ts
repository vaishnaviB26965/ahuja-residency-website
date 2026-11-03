import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type HospitalityServicesContent = PageEditorContent["hospitality-services"];

export function getHospitalityServicesContent(locale: Locale) {
  return queryPageEditor("hospitality-services", locale);
}
