import { getAboutContent } from "@/content/about";
import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { AboutPageNew } from "./_components/AboutPageNew";

type AboutUsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: AboutUsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = await getAboutContent(locale);
  const metadata = { ...content.metadata, title: content.redesign.storyTitle };

  return getLocalizedPageMetadata({ locale, metadata, path: "/about-us/" });
}

export default async function AboutUsPage({ params }: AboutUsPageProps) {
  const { locale } = await params;
  const content = await getAboutContent(locale);

  return <AboutPageNew content={content} />;
}
