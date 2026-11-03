import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type FoodBeveragesContent = PageEditorContent["food-beverages"];

export function getFoodBeveragesContent(locale: Locale) {
  return queryPageEditor("food-beverages", locale);
}
