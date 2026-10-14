import { getTranslations } from "next-intl/server";
import { addDesignReviewToHref } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";

export async function ArticleSections({ activeSection, locale }: { activeSection: "blogs" | "news"; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "navigation" });

  return (
    <nav aria-label={t("articles")} className="mx-auto flex max-w-[83rem] gap-8 border-b border-rule px-5 sm:px-8">
      {(["blogs", "news"] as const).map((section) => (
        <Link
          aria-current={activeSection === section ? "page" : undefined}
          className="inline-flex min-h-12 items-center border-b-2 border-transparent px-1 font-medium text-muted aria-[current=page]:border-brand aria-[current=page]:text-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href={addDesignReviewToHref(section === "blogs" ? "/blogs/" : "/blogs/news/", "new")}
          key={section}
        >
          {t(section)}
        </Link>
      ))}
    </nav>
  );
}
