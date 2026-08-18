import type { Metadata } from "next";
import { getBlogPageContent } from "@/content/blog-page";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageHero } from "../_components/PageHero";
import { BlogListings } from "./_components/BlogListings";

type BlogsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: BlogsPageProps): Promise<Metadata> {
  const { locale } = await params;
  return getLocalizedPageMetadata({
    locale,
    metadata: getBlogPageContent(locale).metadata,
    path: "/blogs/",
  });
}

export default async function BlogsPage({ params }: BlogsPageProps) {
  const { locale } = await params;
  const content = getBlogPageContent(locale);

  return (
    <main id="main-content">
      <PageHero title={content.title} />
      <BlogListings locale={locale} page={1} />
    </main>
  );
}
