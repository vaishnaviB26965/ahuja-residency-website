import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type ManagedHousingContent = PageEditorContent["managed-housing"];

export function getManagedHousingContent(locale: Locale) {
  return queryPageEditor("managed-housing", locale);
}
