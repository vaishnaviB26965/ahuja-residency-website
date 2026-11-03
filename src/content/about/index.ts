import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type AboutContent = PageEditorContent["about"];

export function getAboutContent(locale: Locale) {
  return queryPageEditor("about", locale);
}
