import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type ContactContent = PageEditorContent["contact"];

export function getContactContent(locale: Locale) {
  return queryPageEditor("contact", locale);
}
