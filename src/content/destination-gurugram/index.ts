import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type GurugramDestinationContent = PageEditorContent["destination-gurugram"];

export function getGurugramDestinationContent(locale: Locale) {
  return queryPageEditor("destination-gurugram", locale);
}
