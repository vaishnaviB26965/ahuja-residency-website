import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type StatusPagesContent = PageEditorContent["status-pages"];

export function getStatusPagesContent(locale: Locale) {
  return queryPageEditor("status-pages", locale);
}
