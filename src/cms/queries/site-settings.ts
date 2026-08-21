import "server-only";

import { draftMode, headers } from "next/headers";

import { getCmsPayload } from "@/cms/get-payload";
import type { Locale } from "@/i18n/locales";

export async function querySiteSettings(locale: Locale) {
  const payload = await getCmsPayload();
  const { isEnabled } = await draftMode();
  const authentication = isEnabled
    ? await payload.auth({ headers: await headers() })
    : null;
  const canPreview = Boolean(authentication?.user);

  // This trusted server-only query is the public-site boundary. The generated
  // Global REST endpoint stays authenticated so a caller cannot request drafts.
  return payload.findGlobal({
    draft: canPreview,
    fallbackLocale: false,
    locale,
    overrideAccess: true,
    slug: "site-settings",
    user: authentication?.user ?? undefined,
  });
}
