import { getContactContent } from "@/content/contact";
import { getStatusPagesContent } from "@/content/status-pages";
import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ThankYouPageNew } from "./ThankYouPageNew";

type ThankYouPageProps = {
  params: Promise<{ locale: Locale }>;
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

export default async function ThankYouPage({ params }: ThankYouPageProps) {
  const { locale } = await params;
  const content = (await getStatusPagesContent(locale)).thankYou;

  return (
    <ThankYouPageNew
      content={content.redesign}
      contact={(await getContactContent(locale)).hero}
    />
  );
}
