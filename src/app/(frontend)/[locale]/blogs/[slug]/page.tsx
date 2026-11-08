import { getBlogPageContent } from "@/content/blog-page";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { queryPublishedPostSlugs } from "@/cms/queries/post-publication";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import {
  localizedAbsoluteUrl,
  siteName,
  siteOrigin,
} from "@/i18n/public-urls.mjs";
import { StructuredData } from "../../_components/StructuredData";
import { PostDetailNew } from "../_components/PostDetailNew";
import { getBlogListingPosts, getPost } from "../data";
import { getNewsPosts } from "../news/data";

type Props = {
  params: Promise<{ locale: Locale; slug: string }>;
};

function getArticleStructuredData({
  articleType,
  categoryLabel,
  categoryPath,
  date,
  description,
  homeLabel,
  image,
  keywords,
  locale,
  slug,
  title,
}: {
  articleType: "BlogPosting" | "NewsArticle";
  categoryLabel: string;
  categoryPath: string;
  date: string;
  description: string;
  homeLabel: string;
  image: string;
  keywords?: string[];
  locale: Locale;
  slug: string;
  title: string;
}) {
  const url = localizedAbsoluteUrl(`/blogs/${slug}/`, locale);
  const webpageId = `${url}#webpage`;
  const articleId = `${url}#article`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": webpageId,
        "@type": "WebPage",
        description,
        inLanguage: locale,
        mainEntity: { "@id": articleId },
        name: title,
        url,
      },
      {
        "@id": articleId,
        "@type": articleType,
        datePublished: date.slice(0, 10),
        description,
        headline: title,
        image,
        inLanguage: locale,
        keywords: keywords?.length ? keywords : undefined,
        mainEntityOfPage: { "@id": webpageId },
        publisher: {
          "@id": `${siteOrigin}/#organization`,
          "@type": "Organization",
          name: siteName,
        },
        url,
      },
      {
        "@id": `${url}#breadcrumb`,
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            item: localizedAbsoluteUrl("/", locale),
            name: homeLabel,
            position: 1,
          },
          {
            "@type": "ListItem",
            item: localizedAbsoluteUrl(categoryPath, locale),
            name: categoryLabel,
            position: 2,
          },
          {
            "@type": "ListItem",
            item: url,
            name: title,
            position: 3,
          },
        ],
      },
    ],
  };
}

export async function generateStaticParams() {
  return queryPublishedPostSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  if (!post) return {};
  const t = await getTranslations({ locale, namespace: "blog" });

  return getLocalizedPageMetadata({
    locale,
    metadata: {
      description: post.seoDescription || post.excerpt,
      openGraph: {
        description: post.seoDescription || post.excerpt,
        images: [{ alt: post.imageAlt || post.title, url: post.image }],
        title: post.seoTitle || post.title,
      },
      title: post.seoTitle || t("articleTitle", { title: post.title }),
    },
    path: `/blogs/${slug}/`,
  });
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);

  if (post?.postType === "news") {
    const [navigationT, newsT] = await Promise.all([
      getTranslations({ locale, namespace: "navigation" }),
      getTranslations({ locale, namespace: "news" }),
    ]);
    const relatedPosts = [...(await getNewsPosts(locale))]
      .reverse()
      .filter((candidate) => candidate.slug !== post.slug)
      .slice(0, 3)
      .map((candidate) => ({
        accessibleLabel: newsT("readPost", { title: candidate.title }),
        post: candidate,
      }));

    return (
      <>
        <StructuredData
          data={getArticleStructuredData({
            articleType: "NewsArticle",
            categoryLabel: navigationT("news"),
            categoryPath: "/blogs/news/",
            date: post.date,
            description: post.seoDescription || post.excerpt,
            homeLabel: navigationT("home"),
            image: post.image,
            locale,
            slug,
            title: post.title,
          })}
        />
        <PostDetailNew
          categoryLabel={newsT("category")}
          locale={locale}
          post={post}
          readLabel={newsT("readMore")}
          relatedLabel={newsT("relatedPosts")}
          relatedPosts={relatedPosts}
          shareLabels={{
            facebook: newsT("shareOnFacebook"),
            label: newsT("share"),
            linkedin: newsT("shareOnLinkedIn"),
            pinterest: newsT("shareOnPinterest"),
            x: newsT("shareOnX"),
          }}
        />
      </>
    );
  }

  if (!post || post.postType !== "blog") notFound();

  const [navigationT, t] = await Promise.all([
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "blog" }),
  ]);

  const blogListings = await getBlogListingPosts(locale);
  const postIndex = blogListings.findIndex(
    (candidate) => candidate.slug === post.slug,
  );
  const relatedPosts = blogListings.length
    ? Array.from(
        { length: Math.min(3, Math.max(0, blogListings.length - 1)) },
        (_, index) =>
          blogListings[
            ((postIndex >= 0 ? postIndex : -1) + index + 1) %
              blogListings.length
          ],
      ).filter((candidate) => candidate.slug !== post.slug)
    : [];
  const blogContent = await getBlogPageContent(locale);

  return (
    <>
      <StructuredData
        data={getArticleStructuredData({
          articleType: "BlogPosting",
          categoryLabel: navigationT("blogs"),
          categoryPath: "/blogs/",
          date: post.date,
          description: post.seoDescription || post.excerpt,
          homeLabel: navigationT("home"),
          image: post.image,
          keywords: post.tags,
          locale,
          slug,
          title: post.title,
        })}
      />
      <PostDetailNew
        categoryLabel={blogContent.redesign.categoryLabel}
        locale={locale}
        post={post}
        readLabel={t("readMore")}
        relatedLabel={t("relatedPosts")}
        relatedPosts={relatedPosts.map((candidate) => ({
          accessibleLabel: t("readPost", { title: candidate.title }),
          post: candidate,
        }))}
        tagSeparator={t("tagSeparator")}
        tagsLabel={t("tags")}
      />
    </>
  );
}
