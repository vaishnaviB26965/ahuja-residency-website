import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type VenueCapacityContent = PageEditorContent["venue-capacity"];

export function getVenueCapacityContent(locale: Locale) {
  return queryPageEditor("venue-capacity", locale);
}
