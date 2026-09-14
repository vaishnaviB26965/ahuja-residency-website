import type { PublicPost } from "@/cms/post-data";
import type { Locale } from "@/i18n/locales";
import { localizedAbsoluteUrl } from "@/i18n/public-urls.mjs";
import Image from "next/image";

import { PostContent } from "./PostContent";
import { PostListingCardNew } from "./PostListingCardNew";

import "./post-detail-new.css";

type ShareLabels = {
  label: string;
  linkedin: string;
  pinterest: string;
  x: string;
  facebook: string;
};

export function PostDetailNew({
  categoryLabel,
  locale,
  post,
  readLabel,
  relatedLabel,
  relatedPosts,
  shareLabels,
  tagSeparator,
  tagsLabel,
}: {
  categoryLabel: string;
  locale: Locale;
  post: PublicPost;
  readLabel: string;
  relatedLabel: string;
  relatedPosts: readonly {
    accessibleLabel: string;
    post: PublicPost;
  }[];
  shareLabels?: ShareLabels;
  tagSeparator?: string;
  tagsLabel?: string;
}) {
  const canonicalUrl = localizedAbsoluteUrl(`/blogs/${post.slug}/`, locale);

  return (
    <main
      className="blog-design-system post-detail-design-new"
      id="main-content"
    >
      <div className="post-detail-new-hero">
        <Image
          alt={post.imageAlt || post.title}
          className="object-contain"
          fill
          priority
          sizes="(min-width: 90rem) 1320px, calc(100vw - clamp(2.5rem, 8vw, 7rem))"
          src={post.image}
        />
      </div>

      <article className="post-detail-new-article">
        <header>
          <p>{categoryLabel}</p>
          <h1>{post.title}</h1>
        </header>

        <PostContent blocks={post.blocks} />

        {tagsLabel && post.tags.length > 0 ? (
          <div className="post-detail-new-tags">
            <strong>{tagsLabel}</strong>
            {post.tags.map((tag, index) => (
              <span key={tag}>
                {tag}
                {index < post.tags.length - 1 ? tagSeparator : ""}
              </span>
            ))}
          </div>
        ) : null}

        {shareLabels ? (
          <div className="post-detail-new-share">
            <strong>{shareLabels.label}</strong>
            <a
              aria-label={shareLabels.facebook}
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonicalUrl)}`}
            >
              <span aria-hidden="true">f</span>
            </a>
            <a
              aria-label={shareLabels.x}
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(canonicalUrl)}&text=${encodeURIComponent(post.title)}`}
            >
              <span aria-hidden="true">𝕏</span>
            </a>
            <a
              aria-label={shareLabels.pinterest}
              href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(canonicalUrl)}&media=${encodeURIComponent(post.image)}&description=${encodeURIComponent(post.title)}`}
            >
              <span aria-hidden="true">p</span>
            </a>
            <a
              aria-label={shareLabels.linkedin}
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`}
            >
              <span aria-hidden="true">in</span>
            </a>
          </div>
        ) : null}
      </article>

      {relatedPosts.length > 0 ? (
        <section
          aria-labelledby="post-detail-new-related-title"
          className="post-detail-new-related"
        >
          <h2 id="post-detail-new-related-title">{relatedLabel}</h2>
          <div>
            {relatedPosts.map(({ accessibleLabel, post: related }, index) => (
              <PostListingCardNew
                accessibleLabel={accessibleLabel}
                categoryLabel={categoryLabel}
                eager={index === 0}
                headingLevel="h3"
                key={related.slug}
                locale={locale}
                post={related}
                readLabel={readLabel}
              />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
