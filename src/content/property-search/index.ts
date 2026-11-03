import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type PropertySearchContent = PageEditorContent["property-search"];

export function getPropertySearchContent(locale: Locale) {
  return queryPageEditor("property-search", locale);
}
