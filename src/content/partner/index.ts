import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type PartnerContent = PageEditorContent["partner"];

export function getPartnerContent(locale: Locale) {
  return queryPageEditor("partner", locale);
}
