"use client";

import NextLink from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import {
  resolveDesignReviewValues,
  siteDesigns,
} from "@/design-review";
import type { Locale } from "@/i18n/locales";

const labels: Record<
  Locale,
  { current: string; label: string; new: string }
> = {
  en: {
    current: "Current",
    label: "Site design comparison",
    new: "New",
  },
  ja: {
    current: "現行",
    label: "サイトのデザイン比較",
    new: "新デザイン",
  },
};

export function DesignReviewToolbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const review = resolveDesignReviewValues(searchParams.getAll("design"));

  useEffect(() => {
    document.documentElement.removeAttribute("data-initial-site-design");
  }, [review.design, review.enabled]);

  if (!review.enabled) {
    return null;
  }

  const copy = labels[locale];

  return (
    <aside
      aria-label={copy.label}
      className="fixed right-3 bottom-3 z-[100] flex items-center gap-1 border border-white/25 bg-[#12253c] p-1 text-white shadow-[0_12px_36px_rgba(8,17,30,0.28)] sm:right-5 sm:bottom-5"
      data-site-design={review.design}
    >
      <span className="sr-only">{copy.label}</span>
      {siteDesigns.map((option) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("design", option);
        const active = review.design === option;

        return (
          <NextLink
            aria-current={active ? "page" : undefined}
            className={`px-3 py-2 text-xs font-semibold tracking-[0.06em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              active
                ? "bg-white text-[#12253c]"
                : "bg-transparent text-white hover:bg-white/15"
            }`}
            href={`${pathname}?${params.toString()}`}
            key={option}
          >
            {copy[option]}
          </NextLink>
        );
      })}
    </aside>
  );
}
