import { getTranslations } from "next-intl/server";
import { getCmsPreviewUser } from "@/cms/queries/request-context";
import type { Locale } from "@/i18n/locales";

export async function DraftPreviewNotice({ locale }: { locale: Locale }) {
  if (!await getCmsPreviewUser()) return null;
  const t = await getTranslations({ locale, namespace: "site" });
  return (
    <aside className="relative z-[80] flex flex-wrap justify-center gap-x-4 bg-amber-50 px-4 py-2 text-center text-sm text-gray-900">
      <span>{t("draftPreview")}</span>
      <form action="/api/preview/exit" method="get">
        <button className="cursor-pointer underline" type="submit">{t("exitPreview")}</button>
      </form>
    </aside>
  );
}
