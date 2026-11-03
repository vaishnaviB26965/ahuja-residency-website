import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { PublicFaqPage } from "@/cms/resource-page-data";
import { queryResourcePage } from "@/cms/queries/resource-pages";
import { querySiteSettings } from "@/cms/queries/site-settings";
import { mapCmsContactCta } from "@/cms/site-settings-data";
import { getContactContent } from "@/content/contact";
import { getHelpContent } from "@/content/help";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../_components/ContactCta";
import { PageHero } from "../_components/PageHero";
import { StructuredData } from "../_components/StructuredData";
import { HelpPageNew } from "./_components/HelpPageNew";

type FaqsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

type FaqGroupContent = PublicFaqPage["faqGroups"][number];

export async function generateMetadata({
  params,
}: FaqsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const page = await queryResourcePage(locale, "faqs");
  if (!page || page.pageKey !== "faqs") notFound();

  return getLocalizedPageMetadata({
    locale,
    metadata: { description: page.seoDescription, title: page.seoTitle },
    path: "/faqs/",
  });
}

function FaqGroup({ content }: { content: FaqGroupContent }) {
  return (
    <section aria-labelledby={`${content.key}-title`}>
      <h2
        className="font-display mb-3 text-[1.75rem] leading-[1.2] font-normal text-brand sm:text-[2rem]"
        id={`${content.key}-title`}
      >
        {content.title}
      </h2>
      <div className="border-t border-[#d5d5ce]">
        {content.items.map((faq, index) => (
          <details
            className="group border-x border-b border-[#d5d5ce] bg-page"
            key={faq.question}
            name="resource-faq"
            open={content.openFirst && index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 px-2.5 py-2.5 text-base leading-[1.7] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="w-3 shrink-0 text-xl leading-none before:content-['+'] group-open:before:content-['−']" />
              <span>{faq.question}</span>
            </summary>
            <p className="border-t border-[#d5d5ce] p-2.5 text-base leading-[1.7] text-ink">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default async function FaqsPage({
  params,
  searchParams,
}: FaqsPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const [sourcePage, settings] = await Promise.all([
    queryResourcePage(locale, "faqs"),
    querySiteSettings(locale),
  ]);
  if (!sourcePage || sourcePage.pageKey !== "faqs") notFound();
  const page = resolveDesignReview(query.design).design === "new" && sourcePage.redesignFaqGroups
    ? { ...sourcePage, faqGroups: sourcePage.redesignFaqGroups }
    : sourcePage;
  const contact = mapCmsContactCta(settings);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqGroups.flatMap((group) =>
      group.items.map((faq) => ({
        "@type": "Question",
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
        name: faq.question,
      })),
    ),
  };

  return (
    <>
      <StructuredData data={structuredData} />
      {resolveDesignReview(query.design).design === "new" ? (
        <HelpPageNew
          contact={contact}
          contactContent={(await getContactContent(locale))}
          content={(await getHelpContent(locale))}
          page={page}
        />
      ) : (
        <main id="main-content">
          <PageHero
            heightClassName="h-[378px] nav:h-[340px]"
            image={page.heroImage.url}
            title={page.title}
            titleClassName="text-[1.875rem] leading-[1.3] sm:text-[2.5rem] sm:leading-none"
          />
          <div className="mx-auto max-w-[1340px] space-y-14 px-5 py-[60px] lg:px-0">
            {page.faqGroups.map((group) => (
              <FaqGroup content={group} key={group.key} />
            ))}
          </div>
          <ContactCta {...contact} />
        </main>
      )}
    </>
  );
}
