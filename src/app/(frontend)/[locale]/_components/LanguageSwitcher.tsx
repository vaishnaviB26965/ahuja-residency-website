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
  const targetLocale = publicLocales.find((locale) => locale !== currentLocale);

  if (!targetLocale) {
    return null;
  }

  const query = searchParams.toString();
  const path = localizedPath(currentPath, targetLocale);
  const href = query ? `${path}?${query}` : path;
  const label = localeLabels[targetLocale];

  return (
    <details className="site-language-switcher group relative w-full nav:w-auto nav:shrink-0">
      <summary
        aria-label={localeLabels[currentLocale]}
        className={`font-display flex min-h-[47px] w-full min-w-[clamp(60px,5.583vw,67px)] cursor-pointer items-center justify-start gap-1 px-2.5 py-2.5 text-[clamp(13px,calc(0.833vw+5px),15px)] leading-[1.8] transition-colors focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 nav:w-auto nav:justify-center ${
          overlay
            ? "text-brand hover:text-brand/75 focus-visible:outline-brand md:text-white md:hover:text-white/75 md:focus-visible:outline-white"
            : "text-brand hover:text-brand/75 focus-visible:outline-brand"
        }`}
        title={localeLabels[currentLocale]}
      >
        <span lang={currentLocale}>{currentLocale.toUpperCase()}</span>
        <span
          aria-hidden="true"
          className="ml-auto h-2 w-2 transform-[rotate(-45deg)] border-r border-b border-current nav:hidden"
        />
      </summary>

      <div className="hidden border-t border-rule bg-surface py-1 group-open:block nav:absolute nav:top-full nav:right-0 nav:z-20 nav:min-w-full nav:rounded-[10px] nav:border-0 nav:py-2 nav:shadow-[0_2px_3px_2px_rgba(0,0,0,0.1)] nav:group-hover:block nav:group-focus-within:block">
        <Link
          aria-label={t("switchLanguage", { language: label })}
          className="font-display flex min-h-11 items-center justify-start gap-1 px-2.5 py-2 text-[15px] leading-[1.8] text-ink transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand nav:justify-center"
          href={href}
          hrefLang={targetLocale}
          lang={targetLocale}
        >
          <span>{label}</span>
        </Link>
      </div>
    </details>
  );
}
