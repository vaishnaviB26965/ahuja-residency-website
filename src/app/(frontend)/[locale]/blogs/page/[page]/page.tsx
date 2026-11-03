import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getBlogPageContent } from "@/content/blog-page";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { BlogPageView } from "../../_components/BlogPageView";
import { BLOG_PAGE_COUNT } from "../../data";

type Props = {
  params: Promise<{ locale: Locale; page: string }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: BLOG_PAGE_COUNT - 1 }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page: pageParam } = await params;
  const page = Number(pageParam);
  const t = await getTranslations({ locale, namespace: "blog" });

  return getLocalizedPageMetadata({
    locale,
    metadata: {
      description: t("pageDescription", { page }),
      title: t("pageTitle", { page }),
    },
    path: `/blogs/page/${page}/`,
  });
}

export default async function PaginatedBlogsPage({
  params,
  searchParams,
}: Props) {
  const [{ locale, page: pageParam }, query] = await Promise.all([
    params,
    searchParams,
  ]);
  const page = Number(pageParam);
  if (!Number.isInteger(page) || page < 2 || page > BLOG_PAGE_COUNT) notFound();
  const content = (await getBlogPageContent(locale));
  const review = resolveDesignReview(query.design);

  return (
    <BlogPageView
      content={content}
      design={review.enabled ? review.design : undefined}
      locale={locale}
      page={page}
    />
  );
}
