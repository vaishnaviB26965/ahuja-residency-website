import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type BlogPageContent = PageEditorContent["blog-page"];

export function getBlogPageContent(locale: Locale) {
  return queryPageEditor("blog-page", locale);
}
