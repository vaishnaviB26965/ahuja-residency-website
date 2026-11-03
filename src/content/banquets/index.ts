import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type BanquetsContent = PageEditorContent["banquets"];

export function getBanquetsContent(locale: Locale) {
  return queryPageEditor("banquets", locale);
}
