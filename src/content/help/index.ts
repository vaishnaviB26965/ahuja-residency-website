import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type HelpContent = PageEditorContent["help"];

export function getHelpContent(locale: Locale) {
  return queryPageEditor("help", locale);
}
