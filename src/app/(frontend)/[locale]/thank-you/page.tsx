import type { Metadata } from "next";
import Image from "next/image";
import { getContactContent } from "@/content/contact";
import { getStatusPagesContent } from "@/content/status-pages";
import { addDesignReviewToHref, resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageHero } from "../_components/PageHero";
import { ThankYouPageNew } from "./ThankYouPageNew";

type ThankYouPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: ThankYouPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: {
      ...(await getStatusPagesContent(locale)).thankYou.metadata,
      robots: { follow: false, index: false },
    },
    path: "/thank-you/",
  });
}

export default async function ThankYouPage({
  params,
  searchParams,
}: ThankYouPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getStatusPagesContent(locale)).thankYou;
  const review = resolveDesignReview(query.design);
  const usesNewDesign = review.design === "new";

  if (usesNewDesign) {
    return <ThankYouPageNew content={content.redesign} contact={(await getContactContent(locale)).hero} />;
  }

  return (
    <main id="main-content">
      <PageHero title={content.heroTitle} />
      <section className="relative isolate flex min-h-[540px] items-center justify-center overflow-hidden px-5 py-20 text-center text-white nav:min-h-[690px]">
        <Image
          alt={content.imageAlt}
          className="object-cover"
          fill
          sizes="100vw"
          src={content.image}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto max-w-[1220px]">
          <h2 className="font-display text-[2rem] leading-[1.2] font-normal sm:text-[2.75rem] nav:text-[3.75rem]">
            {content.message}
          </h2>
          <Link
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded-full border border-white px-7 font-semibold transition-colors hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            href={
              review.enabled
                ? addDesignReviewToHref(content.home.href, review.design)
                : content.home.href
            }
          >
            {content.home.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
