import { APIError, type GlobalAfterChangeHook } from "payload";
import { missingEditorTranslations } from "@/cms/editor-translations";

export const requireEditorTranslations: GlobalAfterChangeHook = async ({ doc, global, req }) => {
  if (doc._status !== "published") return doc;
  // afterChange runs inside the write transaction. A rejection preserves the
  // previous publication, including when a new shared row lacks Japanese copy.
  const allLocales = await req.payload.findGlobal({
    slug: global.slug, locale: "all", fallbackLocale: false, depth: 0,
    overrideAccess: true, user: req.user,
    req: { transactionID: req.transactionID, context: req.context },
  });
  const locales = global.slug === "copy-web-story-archive" ? ["en"] : ["en", "ja"];
  const missing = missingEditorTranslations(global.fields, allLocales as unknown as Record<string, unknown>, locales);
  if (missing.length) throw new APIError(`Complete the page translations before publishing: ${missing.slice(0, 6).join("; ")}. Choose the indicated language and save its draft first.`, 400);
  return doc;
};
