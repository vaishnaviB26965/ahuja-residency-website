import "server-only";
import { cache } from "react";
import { notFound } from "next/navigation";

import { getCmsPayload } from "@/cms/get-payload";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import type { Locale } from "@/i18n/locales";

export const querySiteSettings = cache(async (locale: Locale) => {
  const payload = await getCmsPayload();
  const user = await getCmsPreviewUser();

  // This trusted server-only query is the public-site boundary. The generated
  // Global REST endpoint stays authenticated so a caller cannot request drafts.
  const document = await payload.findGlobal({
    draft: Boolean(user),
    fallbackLocale: false,
    locale,
    overrideAccess: true,
    slug: "site-settings",
    user,
  });
  if (!user && document._status !== "published") notFound();
  return document;
});
