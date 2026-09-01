import "server-only";

import { getCmsPayload } from "@/cms/get-payload";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import type { Locale } from "@/i18n/locales";

export async function querySiteSettings(locale: Locale) {
  const payload = await getCmsPayload();
  const user = await getCmsPreviewUser();

  // This trusted server-only query is the public-site boundary. The generated
  // Global REST endpoint stays authenticated so a caller cannot request drafts.
  return payload.findGlobal({
    draft: Boolean(user),
    fallbackLocale: false,
    locale,
    overrideAccess: true,
    slug: "site-settings",
    user,
  });
}
