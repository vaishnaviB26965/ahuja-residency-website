import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type NewsPageContent = PageEditorContent["news-page"];

export function getNewsPageContent(locale: Locale) {
  return queryPageEditor("news-page", locale);
}
