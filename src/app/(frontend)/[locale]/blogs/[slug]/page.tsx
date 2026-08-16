import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { PostContent } from "../_components/PostContent";
import {
  blogArticleSlugs,
  getBlogArticle,
  getBlogArticles,
} from "../data";
import { NewsPostDetail } from "../news/_components/NewsPostDetail";
import { getNewsPost, newsPostSlugs } from "../news/data";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

const postDateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...blogArticleSlugs,
    ...newsPostSlugs,
  ].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getBlogArticle(locale, slug) ?? getNewsPost(locale, slug);
  if (!post) return {};

  return {
    title: post.seoTitle || `${post.title} - Ahuja Residences`,
    description: post.seoDescription || post.excerpt,
    openGraph: {
      images: [{ alt: post.imageAlt || post.title, url: post.image }],
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  const newsPost = getNewsPost(locale, slug);
  if (newsPost) return <NewsPostDetail locale={locale} post={newsPost} />;

  const post = getBlogArticle(locale, slug);
  if (!post) notFound();

  const blogArticles = getBlogArticles(locale);
  const postIndex = blogArticles.findIndex(
    (candidate) => candidate.slug === post.slug,
  );
  const relatedPosts = Array.from(
    { length: 3 },
    (_, index) =>
      blogArticles[(postIndex + index + 1) % blogArticles.length],
  );

  return (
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
            <strong className="text-ink">Tags:</strong>
            {post.tags.map((tag, index) => (
              <span className="text-brand" key={tag}>
                {tag}{index < post.tags.length - 1 ? "," : ""}
              </span>
            ))}
          </div>
        ) : null}
      </article>

      <section aria-labelledby="related-posts-title" className="mx-auto mt-16 max-w-[1440px] px-5 sm:px-8">
        <h2 className="font-display text-3xl font-normal text-brand" id="related-posts-title">
          Related Posts
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {relatedPosts.map((related) => (
            <article key={related.slug}>
              <Link className="group block" href={`/blogs/${related.slug}/`}>
                <div className="relative aspect-[16/9] overflow-hidden bg-rule">
                  <Image
                    alt={related.imageAlt || related.title}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                    fill
                    sizes="(min-width: 48rem) 31vw, calc(100vw - 40px)"
                    src={related.image}
                  />
                </div>
                <time className="mt-4 block text-sm text-muted" dateTime={related.date}>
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
  );
}
