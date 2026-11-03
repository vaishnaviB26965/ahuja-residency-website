import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { notFound } from "next/navigation";
import { isProductionDeployment } from "@/cms/access";
import { getCmsPayload } from "@/cms/get-payload";
import { mapPageEditorNode } from "@/cms/page-editor-data";
import { pageEditorDefinitions, pageEditorSlug, pageEditorTag, type PageEditorKey } from "@/cms/page-editor-schema";
import type { PageEditorContent } from "@/cms/page-editor-types";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import type { Locale } from "@/i18n/locales";

async function readPageEditor(key: PageEditorKey, locale: Locale, user?: Awaited<ReturnType<typeof getCmsPreviewUser>>) {
  const payload = await getCmsPayload();
  const document = await payload.findGlobal({ slug: pageEditorSlug(key), locale, fallbackLocale: false, depth: 1, draft: Boolean(user), overrideAccess: true, user });
  if (!user && document._status !== "published") notFound();
  return mapPageEditorNode({ kind: "group", fields: pageEditorDefinitions[key].fields }, document);
}

export const queryPageEditor = cache(async <K extends PageEditorKey>(key: K, locale: Locale): Promise<PageEditorContent[K]> => {
  const user = await getCmsPreviewUser();
  const read = () => readPageEditor(key, locale, user);
  return (user || !isProductionDeployment() ? await read() : await unstable_cache(read, [pageEditorTag(key), locale, process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_URL ?? "local"], { revalidate: false, tags: [pageEditorTag(key)] })()) as PageEditorContent[K];
});
