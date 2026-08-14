import type { HomeContent } from "@/content/home";
import type { Locale } from "@/i18n/locales";
import { AnimatedStatistics } from "../AnimatedStatistics";

export function HomeStatistics({
  content,
  locale,
}: {
  content: HomeContent["introduction"];
  locale: Locale;
}) {
  return (
    <AnimatedStatistics
      numberLocale={locale}
      statistics={content.statistics}
      valueSuffix={content.valueSuffix}
    />
  );
}
