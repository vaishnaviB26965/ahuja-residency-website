import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostContent } from "../_components/PostContent";
import { blogPosts, getBlogPost } from "../data";
import { RelatedNewsPosts } from "../news/_components/RelatedNewsPosts";
import { getNewsPost, newsPosts, type NewsPost } from "../news/data";

type Props = { params: Promise<{ slug: string }> };

const postDateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

export const dynamicParams = false;

export function generateStaticParams() {
  return [...blogPosts, ...newsPosts].map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const post = getBlogPost(slug) ?? getNewsPost(slug);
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
  const slug = (await params).slug;
  const newsPost = getNewsPost(slug);
  if (newsPost) return <NewsPostDetail post={newsPost} />;

  const post = getBlogPost(slug);
  if (!post) notFound();

  const postIndex = blogPosts.findIndex((candidate) => candidate.slug === post.slug);
  const relatedPosts = Array.from(
    { length: 3 },
    (_, index) => blogPosts[(postIndex + index + 1) % blogPosts.length],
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

function NewsPostDetail({ post }: { post: NewsPost }) {
  const relatedPosts = [...newsPosts]
    .reverse()
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, 3)
    .map(({ author, date, image, slug, title }) => ({ author, date, image, slug, title }));
  const canonicalUrl = `https://ahujaresidences.com/blogs/${post.slug}/`;

  return (
    <main id="main-content" className="bg-page pb-20">
      <div className="px-[15px] pt-[15px]">
        <div className="relative mx-auto aspect-video max-w-[1600px] overflow-hidden bg-rule">
          <Image
            alt=""
            aria-hidden="true"
            className="object-cover"
            fill
            priority
            sizes="calc(100vw - 30px)"
            src={post.image}
          />
        </div>
      </div>

      <article className="mx-auto max-w-[1600px] px-[15px]">
        <h1 className="font-display mt-2.5 mb-[25px] pt-2.5 pb-5 text-center text-[2rem] leading-[1.1] font-normal text-brand capitalize sm:text-[2.5rem] sm:leading-[1.1]">
          {post.title}
        </h1>
        <div className="sm:px-[50px]">
          <PostContent blocks={post.blocks} />
        </div>

        <div className="mt-20 border-t border-rule pt-10">
          <div className="flex items-center gap-1 text-base text-brand">
            <strong className="text-ink">Share:</strong>
            <a
              aria-label="Share on Facebook"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonicalUrl)}`}
            >
              f
            </a>
            <a
              aria-label="Share on X"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(canonicalUrl)}&text=${encodeURIComponent(post.title)}`}
            >
              𝕏
            </a>
            <a
              aria-label="Share on Pinterest"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(canonicalUrl)}&media=${encodeURIComponent(post.image)}&description=${encodeURIComponent(post.title)}`}
            >
              p
            </a>
            <a
              aria-label="Share on LinkedIn"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`}
            >
              in
            </a>
          </div>
        </div>
      </article>

      <section aria-labelledby="related-news-title" className="mx-auto mt-10 max-w-[1600px] px-[15px]">
        <h2 className="font-display text-3xl font-normal text-brand" id="related-news-title">
          Related Posts
        </h2>
        <RelatedNewsPosts posts={relatedPosts} />
      </section>
    </main>
  );
}
