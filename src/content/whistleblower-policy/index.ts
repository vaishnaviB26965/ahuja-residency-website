import type { Locale } from "@/i18n/locales";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { queryPageEditor } from "@/cms/queries/page-editor";

export type WhistleblowerPolicyContent = PageEditorContent["whistleblower-policy"];

export function getWhistleblowerPolicyContent(locale: Locale) {
  return queryPageEditor("whistleblower-policy", locale);
}
