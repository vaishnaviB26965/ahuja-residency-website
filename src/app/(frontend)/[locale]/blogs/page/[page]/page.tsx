import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getBlogPageContent } from "@/content/blog-page";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageHero } from "../../../_components/PageHero";
import { BlogListings } from "../../_components/BlogListings";
import { BLOG_PAGE_COUNT } from "../../data";

type Props = { params: Promise<{ locale: Locale; page: string }> };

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

export default async function PaginatedBlogsPage({ params }: Props) {
  const { locale, page: pageParam } = await params;
  const page = Number(pageParam);
  if (!Number.isInteger(page) || page < 2 || page > BLOG_PAGE_COUNT) notFound();
  const content = getBlogPageContent(locale);

  return (
    <main id="main-content">
      <PageHero title={content.title} />
      <BlogListings locale={locale} page={page} />
    </main>
  );
}
