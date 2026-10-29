"use client";

import { useLocale } from "next-intl";

/**
 * Native date inputs follow the browser's locale (often mm/dd/yyyy). Repeat the
 * chosen date in the site's own day-month-year format next to the field label.
 * The input already exposes its value to assistive technology, so this is hidden.
 */
export function DateReadout({ value }: { value: string | undefined }) {
  const locale = useLocale();
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;

  return (
    <span aria-hidden="true" className="date-readout">
      {new Intl.DateTimeFormat(locale === "ja" ? "ja-JP" : "en-IN", {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
        year: "numeric",
      }).format(date)}
    </span>
  );
}
