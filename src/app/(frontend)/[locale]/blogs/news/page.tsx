import { getNewsPageContent } from "@/content/news-page";
import { orderNewsBySource } from "@/content/news-source-link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { ArticleSections } from "../_components/ArticleSections";
import { PostListingCardNew } from "../_components/PostListingCardNew";
import { getNewsPosts } from "./data";

type NewsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: NewsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getNewsPageContent(locale)).metadata,
    path: "/blogs/news/",
  });
}

export default async function NewsPage({ params }: NewsPageProps) {
  const { locale } = await params;
  const content = await getNewsPageContent(locale);
  const posts = await getNewsPosts(locale);
  const t = await getTranslations({ locale, namespace: "news" });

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
