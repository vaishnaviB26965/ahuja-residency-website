import { queryResourcePage } from "@/cms/queries/resource-pages";
import { getHelpContent } from "@/content/help";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { StructuredData } from "../_components/StructuredData";
import { HelpPageNew } from "./_components/HelpPageNew";

type FaqsPageProps = {
  params: Promise<{ locale: Locale }>;
};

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

export default async function FaqsPage({ params }: FaqsPageProps) {
  const { locale } = await params;
  const sourcePage = await queryResourcePage(locale, "faqs");
  if (!sourcePage || sourcePage.pageKey !== "faqs") notFound();
  const page = sourcePage.redesignFaqGroups
    ? { ...sourcePage, faqGroups: sourcePage.redesignFaqGroups }
    : sourcePage;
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
      <HelpPageNew content={await getHelpContent(locale)} page={page} />
    </>
  );
}
