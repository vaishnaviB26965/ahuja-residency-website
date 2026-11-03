import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type EventLocationsContent = PageEditorContent["event-locations"];

export function getEventLocationsContent(locale: Locale) {
  return queryPageEditor("event-locations", locale);
}
