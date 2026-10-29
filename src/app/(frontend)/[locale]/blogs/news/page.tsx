import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { getNewsPageContent } from "@/content/news-page";
import { orderNewsBySource } from "@/content/news-source-link";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { PageHero } from "../../_components/PageHero";
import { ArticleSections } from "../_components/ArticleSections";
import { PostListingCardNew } from "../_components/PostListingCardNew";
import { getNewsPosts } from "./data";

type NewsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: NewsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: getNewsPageContent(locale).metadata,
    path: "/blogs/news/",
  });
}

export default async function NewsPage({
  params,
  searchParams,
}: NewsPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = getNewsPageContent(locale);
  const posts = await getNewsPosts(locale);
  const t = await getTranslations({ locale, namespace: "news" });
  const review = resolveDesignReview(query.design);

  if (review.design === "new") {
    return (
      <main className="blog-design-system bg-page" id="main-content">
        <PageIntroNew
          description={content.metadata.description}
          title={content.title}
        />
        <ArticleSections activeSection="news" locale={locale} />
        <section
          aria-label={t("listingLabel")}
          className="px-[clamp(1.25rem,4vw,3.5rem)] pt-[clamp(1.375rem,2.4vw,2rem)] pb-[clamp(3rem,5.4vw,5rem)]"
        >
          <div className="mx-auto grid max-w-[83rem] grid-cols-1 items-start gap-x-[clamp(1.25rem,2.2vw,2rem)] gap-y-[clamp(2rem,3.4vw,3.25rem)] min-[701px]:grid-cols-2 min-[1101px]:grid-cols-3">
            {orderNewsBySource(posts).map((post, index) => (
              <PostListingCardNew
                accessibleLabel={t("readPost", { title: post.title })}
                categoryLabel={t("category")}
                eager={index === 0}
                key={post.slug}
                locale={locale}
                post={post}
                readLabel={t("readMore")}
              />
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main id="main-content">
      <PageHero
        heightClassName="h-[306px] nav:h-[323px]"
        image="https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-3.6-scaled.webp"
        title={content.title}
      />
      <section
        aria-label={t("listingLabel")}
        className="px-5 py-16 sm:px-8 lg:px-10 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1360px] gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-20">
          {posts.map((post, index) => (
            <article
              className="content-scroll-reveal overflow-hidden bg-[#b5d5e6] [contain-intrinsic-block-size:auto_610px] [content-visibility:auto]"
              key={post.slug}
            >
              <Link
                aria-label={t("readPost", { title: post.title })}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand"
                href={`/blogs/${post.slug}/`}
              >
                <div className="relative aspect-video overflow-hidden bg-[#dbe8ef]">
                  <Image
                    alt=""
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(min-width: 64rem) 31vw, (min-width: 40rem) 46vw, calc(100vw - 40px)"
                    src={post.image}
                  />
                </div>
                <div className="mt-[38px] px-[15px] pb-[38px]">
                  <p className="text-sm leading-[1.83] text-muted">
                    {t("by")} {" "}
                    <strong className="font-medium text-ink">
                      {post.author}
                    </strong>
                    <span aria-hidden="true"> · </span>
                    {t("category")}
                  </p>
                  <h2 className="font-display mt-3 line-clamp-3 text-[1.875rem] leading-[1.2] font-normal text-[#0d324d] capitalize">
                    {post.title}
                  </h2>
                  <p className="mt-5 line-clamp-3 text-base leading-[1.7] text-muted">
                    {post.excerpt}
                  </p>
                  <span className="font-display mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-5 text-[15px] text-white">
                    {t("readMore")} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
