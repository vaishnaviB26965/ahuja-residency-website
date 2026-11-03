import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type AsagaoContent = PageEditorContent["asagao"];

export function getAsagaoContent(locale: Locale) {
  return queryPageEditor("asagao", locale);
}
