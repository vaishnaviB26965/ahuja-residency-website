import type { Metadata } from "next";
import { getStatusPagesContent } from "@/content/status-pages";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageHero } from "../_components/PageHero";

type BookingConfirmationPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: BookingConfirmationPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: {
      ...getStatusPagesContent(locale).bookingConfirmation.metadata,
      robots: { follow: false, index: false },
    },
    path: "/booking-confirmation/",
  });
}

export default async function BookingConfirmationPage({
  params,
}: BookingConfirmationPageProps) {
  const { locale } = await params;
  const content = getStatusPagesContent(locale).bookingConfirmation;

  return (
    <main id="main-content">
      <PageHero title={content.heroTitle} />
      <section className="bg-[#f4f4ef] px-5 py-20 sm:px-8 nav:py-28">
        <div className="mx-auto max-w-[760px] border border-rule bg-white px-6 py-12 text-center shadow-[0_12px_35px_rgba(0,0,0,0.08)] sm:px-12">
          <h2 className="font-display text-[2rem] leading-tight font-normal text-brand sm:text-[2.5rem]">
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
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={`tel:${content.phone}`}
            >
              {content.callLabel}
            </a>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand px-7 font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={content.contact.href}
            >
              {content.contact.label}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
