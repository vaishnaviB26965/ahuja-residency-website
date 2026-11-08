import { getBlogPageContent } from "@/content/blog-page";
import type { Metadata } from "next";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { BlogPageView } from "./_components/BlogPageView";

type BlogsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: BlogsPageProps): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    metadata: (await getBlogPageContent(locale)).metadata,
    path: "/blogs/",
  });
}

export default async function BlogsPage({ params }: BlogsPageProps) {
  const { locale } = await params;
  const content = await getBlogPageContent(locale);

  return (
    <BlogPageView
      content={content}

      locale={locale}
      page={1}
    />
  );
}
