import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { getPathname } from "@/i18n/navigation";
import { PostContent } from "../../_components/PostContent";
import { getNewsPosts, type NewsPost } from "../data";
import { RelatedNewsPosts } from "./RelatedNewsPosts";

export async function NewsPostDetail({
  locale,
  post,
}: {
  locale: Locale;
  post: NewsPost;
}) {
  const t = await getTranslations({ locale, namespace: "news" });
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
  });
  const relatedPosts = [...getNewsPosts(locale)]
    .reverse()
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, 3)
    .map(({ author, date, image, slug, title }) => ({
      author,
      date,
      dateLabel: dateFormatter.format(new Date(date)),
      image,
      slug,
      title,
    }));
  const canonicalPath = getPathname({
    href: `/blogs/${post.slug}/`,
    locale,
  });
  const canonicalUrl = new URL(
    canonicalPath,
    "https://ahujaresidences.com",
  ).toString();

  return (
    <main id="main-content" className="bg-page pb-20">
      <div className="px-[15px] pt-[15px]">
        <div className="relative mx-auto aspect-video max-w-[1600px] overflow-hidden bg-rule">
          <Image
            alt={post.imageAlt}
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
            <strong className="text-ink">{t("share")}</strong>
            <a
              aria-label={t("shareOnFacebook")}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonicalUrl)}`}
            >
              <span aria-hidden="true" className="before:content-['f']" />
            </a>
            <a
              aria-label={t("shareOnX")}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(canonicalUrl)}&text=${encodeURIComponent(post.title)}`}
            >
              <span aria-hidden="true" className="before:content-['𝕏']" />
            </a>
            <a
              aria-label={t("shareOnPinterest")}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(canonicalUrl)}&media=${encodeURIComponent(post.image)}&description=${encodeURIComponent(post.title)}`}
            >
              <span aria-hidden="true" className="before:content-['p']" />
            </a>
            <a
              aria-label={t("shareOnLinkedIn")}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`}
            >
              <span aria-hidden="true" className="before:content-['in']" />
            </a>
          </div>
        </div>
      </article>

      <section
        aria-labelledby="related-news-title"
        className="mx-auto mt-10 max-w-[1600px] px-[15px]"
      >
        <h2
          className="font-display text-3xl font-normal text-brand"
          id="related-news-title"
        >
          {t("relatedPosts")}
        </h2>
        <RelatedNewsPosts
          nextLabel={t("nextRelatedPosts")}
          posts={relatedPosts}
          previousLabel={t("previousRelatedPosts")}
        />
      </section>
    </main>
  );
}
