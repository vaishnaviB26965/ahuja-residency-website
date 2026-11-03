import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type RestaurantsBanquetContent = PageEditorContent["restaurants-banquet"];

export function getRestaurantsBanquetContent(locale: Locale) {
  return queryPageEditor("restaurants-banquet", locale);
}
