import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type GalleryContent = PageEditorContent["gallery"];

export function getGalleryContent(locale: Locale) {
  return queryPageEditor("gallery", locale);
}
