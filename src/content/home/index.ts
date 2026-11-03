import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type HomeContent = PageEditorContent["home"];

export function getHomeContent(locale: Locale) {
  return queryPageEditor("home", locale);
}
