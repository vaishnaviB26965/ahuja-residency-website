import type { Metadata } from "next";
import { getStatusPagesContent } from "@/content/status-pages";
import { addDesignReviewToHref, resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageIntroNew } from "../_components/PageIntroNew";
import { PageHero } from "../_components/PageHero";

type BookingConfirmationPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: BookingConfirmationPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: {
      ...(await getStatusPagesContent(locale)).bookingConfirmation.metadata,
      robots: { follow: false, index: false },
    },
    path: "/booking-confirmation/",
  });
}

export default async function BookingConfirmationPage({
  params,
  searchParams,
}: BookingConfirmationPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getStatusPagesContent(locale)).bookingConfirmation;
  const review = resolveDesignReview(query.design);
  const usesNewDesign = review.design === "new";

  return (
    <main
      className={usesNewDesign ? "blog-design-system status-typography-new" : undefined}
      id="main-content"
    >
      {usesNewDesign ? (
        <PageIntroNew title={content.heroTitle} />
      ) : (
        <PageHero title={content.heroTitle} />
      )}
      <section className="bg-[#f4f4ef] px-5 py-20 sm:px-8 nav:py-28">
        <div
          className={`mx-auto max-w-[760px] border border-rule px-6 py-12 text-center sm:px-12 ${usesNewDesign ? "bg-page" : "bg-white shadow-[0_12px_35px_rgba(0,0,0,0.08)]"}`}
        >
          <h2
            className={`font-display text-[2rem] leading-tight font-normal sm:text-[2.5rem] ${usesNewDesign ? "text-ink" : "text-brand"}`}
          >
            {content.title}
          </h2>
          <p className="mx-auto mt-6 max-w-[620px] text-base leading-7 text-muted sm:text-lg">
            {content.providerStatus}
          </p>
          <p className="mx-auto mt-4 max-w-[620px] text-base leading-7 text-muted sm:text-lg">
            {content.supportGuidance}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              className={`inline-flex min-h-12 items-center justify-center bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${usesNewDesign ? "rounded-none" : "rounded-full"}`}
              href={`tel:${content.phone}`}
            >
              {content.callLabel}
            </a>
            <Link
              className={`inline-flex min-h-12 items-center justify-center border border-brand px-7 font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${usesNewDesign ? "rounded-none" : "rounded-full"}`}
              href={
                review.enabled
                  ? addDesignReviewToHref(content.contact.href, review.design)
                  : content.contact.href
              }
            >
              {content.contact.label}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
