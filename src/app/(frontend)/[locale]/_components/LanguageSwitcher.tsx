"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

import { localeLabels, publicLocales } from "@/i18n/locales";
import { usePathname } from "@/i18n/navigation";
import { localizedPath } from "@/i18n/public-urls.mjs";

export function LanguageSwitcher({ overlay }: { overlay: boolean }) {
  const currentLocale = useLocale();
  const currentPath = usePathname();
  const searchParams = useSearchParams();
  const t = useTranslations("navigation");
  const targetLocale = publicLocales.find(
    (locale) => locale !== currentLocale,
  );

  if (!targetLocale) {
    return null;
  }

  const query = searchParams.toString();
  const path = localizedPath(currentPath, targetLocale);
  const href = query ? `${path}?${query}` : path;
  const label = localeLabels[targetLocale];

  return (
    <Link
      aria-label={t("switchLanguage", { language: label })}
      className={`order-1 inline-flex min-h-11 shrink-0 items-center rounded-full border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
        overlay
          ? "border-brand/40 text-brand hover:bg-brand/5 focus-visible:outline-brand wide-nav:border-white/70 wide-nav:text-white wide-nav:hover:bg-white/10 wide-nav:focus-visible:outline-white"
          : "border-brand/40 text-brand hover:bg-brand/5 focus-visible:outline-brand"
      }`}
      href={href}
      hrefLang={targetLocale}
      lang={targetLocale}
    >
      {label}
    </Link>
  );
}
