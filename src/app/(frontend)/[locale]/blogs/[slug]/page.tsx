import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getBlogPageContent } from "@/content/blog-page";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { readPublicPostSlugs } from "@/i18n/public-post-routes";
import {
  localizedAbsoluteUrl,
  siteName,
  siteOrigin,
} from "@/i18n/public-urls.mjs";
import { StructuredData } from "../../_components/StructuredData";
import { PostDetailNew } from "../_components/PostDetailNew";
import { PostContent } from "../_components/PostContent";
import { getBlogListingPosts, getPost } from "../data";
import { NewsPostDetail } from "../news/_components/NewsPostDetail";
import { getNewsPosts } from "../news/data";

type Props = {
  params: Promise<{ locale: Locale; slug: string }>;
  searchParams: Promise<{ design?: string | string[] }>;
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
  return (await readPublicPostSlugs()).map((slug) => ({ slug }));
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

export default async function PostPage({ params, searchParams }: Props) {
  const [{ locale, slug }, query] = await Promise.all([params, searchParams]);
  const post = await getPost(locale, slug);
  const review = resolveDesignReview(query.design);

  if (post?.postType === "news") {
    const [navigationT, newsT] = await Promise.all([
      getTranslations({ locale, namespace: "navigation" }),
      getTranslations({ locale, namespace: "news" }),
    ]);
    const relatedPosts =
      review.design === "new"
        ? [...(await getNewsPosts(locale))]
            .reverse()
            .filter((candidate) => candidate.slug !== post.slug)
            .slice(0, 3)
            .map((candidate) => ({
              accessibleLabel: newsT("readPost", { title: candidate.title }),
              post: candidate,
            }))
        : [];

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
        {review.design === "new" ? (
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
        ) : (
          <NewsPostDetail locale={locale} post={post} />
        )}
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
  const postDateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
  });
  const blogContent = (await getBlogPageContent(locale));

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
      {review.design === "new" ? (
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
      ) : (
        <main id="main-content" className="bg-page pb-20">
          <div className="px-4 pt-4">
            <div className="relative mx-auto aspect-[16/9] max-w-[1600px] overflow-hidden bg-rule">
              <Image
                alt={post.imageAlt || post.title}
                className="object-cover"
                fill
                priority
                sizes="calc(100vw - 32px)"
                src={post.image}
              />
            </div>
          </div>

          <article className="mx-auto max-w-[1440px] px-5 pt-6 sm:px-8 sm:pt-8">
            <h1 className="font-display text-[2rem] leading-[1.15] font-normal text-brand sm:text-[2.5rem]">
              {post.title}
            </h1>
            <div className="mt-10">
              <PostContent blocks={post.blocks} />
            </div>

            {post.tags.length ? (
              <div className="mt-12 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-rule pt-6 text-sm">
                <strong className="text-ink">{t("tags")}</strong>
                {post.tags.map((tag, index) => (
                  <span className="text-brand" key={tag}>
                    {tag}
                    {index < post.tags.length - 1 ? t("tagSeparator") : ""}
                  </span>
                ))}
              </div>
            ) : null}
          </article>

          <section
            aria-labelledby="related-posts-title"
            className="mx-auto mt-16 max-w-[1440px] px-5 sm:px-8"
          >
            <h2
              className="font-display text-3xl font-normal text-brand"
              id="related-posts-title"
            >
              {t("relatedPosts")}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {relatedPosts.map((related) => (
                <article key={related.slug}>
                  <Link
                    aria-label={t("readPost", { title: related.title })}
                    className="group block"
                    href={`/blogs/${related.slug}/`}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-rule">
                      <Image
                        alt=""
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                        fill
                        sizes="(min-width: 48rem) 31vw, calc(100vw - 40px)"
                        src={related.image}
                      />
                    </div>
                    <time
                      className="mt-4 block text-sm text-muted"
                      dateTime={related.date}
                    >
                      {postDateFormatter.format(new Date(related.date))}
                    </time>
                    <h3 className="font-display mt-2 text-xl leading-tight font-normal text-brand group-hover:underline">
                      {related.title}
                    </h3>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </main>
      )}
    </>
  );
}
