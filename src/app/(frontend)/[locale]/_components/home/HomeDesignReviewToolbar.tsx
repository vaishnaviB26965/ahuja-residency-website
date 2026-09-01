import NextLink from "next/link";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";
import {
  homeDesigns,
  type HomeDesign,
} from "./home-design-review";

const labels: Record<
  Locale,
  { current: string; label: string; new: string }
> = {
  en: {
    current: "Current",
    label: "Homepage design comparison",
    new: "New",
  },
  ja: {
    current: "現行",
    label: "ホームページのデザイン比較",
    new: "新デザイン",
  },
};

export function HomeDesignReviewToolbar({
  design,
  locale,
}: {
  design: HomeDesign;
  locale: Locale;
}) {
  const copy = labels[locale];
  const pathname = localizedPath("/", locale);

  return (
    <aside
      aria-label={copy.label}
      className="fixed right-3 bottom-3 z-[100] flex items-center gap-1 border border-white/25 bg-[#12253c] p-1 text-white shadow-[0_12px_36px_rgba(8,17,30,0.28)] sm:right-5 sm:bottom-5"
    >
      <span className="sr-only">{copy.label}</span>
      {homeDesigns.map((option) => {
        const active = design === option;

        return (
          <NextLink
            aria-current={active ? "page" : undefined}
            className={`px-3 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              active
                ? "bg-white text-[#12253c]"
                : "bg-transparent text-white hover:bg-white/15"
            }`}
            href={`${pathname}?design=${option}`}
            key={option}
          >
            {copy[option]}
          </NextLink>
        );
      })}
    </aside>
  );
}
