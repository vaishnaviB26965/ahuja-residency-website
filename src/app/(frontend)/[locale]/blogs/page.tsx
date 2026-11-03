import type { Metadata } from "next";
import { getBlogPageContent } from "@/content/blog-page";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { BlogPageView } from "./_components/BlogPageView";

type BlogsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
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

export default async function BlogsPage({
  params,
  searchParams,
}: BlogsPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getBlogPageContent(locale));
  const review = resolveDesignReview(query.design);

  return (
    <BlogPageView
      content={content}
      design={review.enabled ? review.design : undefined}
      locale={locale}
      page={1}
    />
  );
}
