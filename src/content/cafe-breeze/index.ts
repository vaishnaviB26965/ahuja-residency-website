import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type CafeBreezeContent = PageEditorContent["cafe-breeze"];

export function getCafeBreezeContent(locale: Locale) {
  return queryPageEditor("cafe-breeze", locale);
}
