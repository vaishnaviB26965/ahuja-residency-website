import { getLocale, getTranslations } from "next-intl/server";
import { getContactContent } from "@/content/contact";
import { addDesignReviewToHref } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import "./mobile-stay-actions.css";

export async function MobileStayActions({
  bookingHref = "/blogs/search-listing/",
  filters = false,
}: {
  bookingHref?: string;
  filters?: boolean;
}) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("mobileStayActions")]);
  const { phone } = (await getContactContent(locale as Locale)).hero;

  return (
    <nav aria-label={t("label")} className="mobile-stay-actions">
      {filters ? (
        <a href="#stay-filters">{t("filters")}</a>
      ) : (
        <Link href={addDesignReviewToHref(bookingHref, "new")}>{t("book")}</Link>
      )}
      <Link href={addDesignReviewToHref("/contact-us/", "new")}>{t("contact")}</Link>
      <a href={`tel:${phone}`}>{t("call")}</a>
    </nav>
  );
}
