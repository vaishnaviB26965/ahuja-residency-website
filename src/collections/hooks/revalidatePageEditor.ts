import { revalidatePath, revalidateTag } from "next/cache";
import type { GlobalAfterChangeHook } from "payload";
import { pageEditorTag, type PageEditorKey } from "@/cms/page-editor-schema";

export function revalidatePageEditor(key: PageEditorKey): GlobalAfterChangeHook {
  return ({ doc, req }) => {
    if (!req.context.disableRevalidate) {
      revalidateTag(pageEditorTag(key), { expire: 0 });
      // Contacts, listings and Team introductions have consumers on other pages.
      revalidatePath("/", "layout");
    }
    return doc;
  };
}
