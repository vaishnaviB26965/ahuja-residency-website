import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type MeetingsContent = PageEditorContent["meetings"];

export function getMeetingsContent(locale: Locale) {
  return queryPageEditor("meetings", locale);
}
