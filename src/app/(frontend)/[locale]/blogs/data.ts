import {
  blogArticleContentSlugs,
  getBlogArticleContent,
  type BlogArticleContent,
} from "@/content/blog-articles";
import {
  getBlogPreviews,
  type BlogPreview,
} from "@/content/blog-previews";
import blogPosts from "@/content/blog-posts.json";
import type { PostBlock } from "@/content/post-content";
import type { Locale } from "@/i18n/locales";
import { BLOG_POSTS_PER_PAGE } from "./pagination";

export type BlogArticle = {
  blocks: PostBlock[];
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  seoDescription: string;
  seoTitle: string;
  slug: string;
  tags: string[];
  title: string;
};

const postBySlug = new Map(
  blogPosts.map((post) => [post.slug, post]),
);

if (postBySlug.size !== blogPosts.length) {
  throw new Error("Blog post slugs must be unique");
}

export const blogArticleSlugs = getBlogPreviews("en").map(
  (preview) => preview.slug,
);

const contentSlugSet = new Set(blogArticleContentSlugs);
if (
  blogArticleSlugs.length !== contentSlugSet.size ||
  blogArticleSlugs.some((slug) => !contentSlugSet.has(slug))
) {
  throw new Error("Every Blog preview must have paired article content");
}

export const BLOG_PAGE_COUNT = Math.ceil(
  blogArticleSlugs.length / BLOG_POSTS_PER_PAGE,
);

function getBlogPost(slug: string) {
  const post = postBySlug.get(slug);
  if (!post) throw new Error(`Blog post is missing for ${slug}`);
  return post;
}

function getPreview(locale: Locale, slug: string) {
  const preview = getBlogPreviews(locale).find((item) => item.slug === slug);
  if (!preview) throw new Error(`Blog preview is missing for ${slug}`);
  return preview;
}

export type BlogListingPost = BlogPreview & {
  date: string;
  image: string;
};

function joinPreviews(locale: Locale) {
  const previews = getBlogPreviews(locale);

  if (previews.length !== postBySlug.size) {
    throw new Error(
      `Blog preview count does not match article count for ${locale}`,
    );
  }

  return previews.map((preview) => {
    const post = getBlogPost(preview.slug);

    return { date: post.date, image: post.image, ...preview };
  });
}

const listingsByLocale: Record<Locale, readonly BlogListingPost[]> = {
  en: joinPreviews("en"),
  ja: joinPreviews("ja"),
};

export function getBlogListingPosts(locale: Locale) {
  return listingsByLocale[locale];
}

export function getBlogPage(page: number, locale: Locale) {
  const start = (page - 1) * BLOG_POSTS_PER_PAGE;
  return getBlogListingPosts(locale).slice(
    start,
    start + BLOG_POSTS_PER_PAGE,
  );
}

function assembleLocalizedArticle(
  locale: Locale,
  content: BlogArticleContent,
): BlogArticle {
  const post = getBlogPost(content.slug);
  const preview = getPreview(locale, content.slug);

  return {
    blocks: content.blocks,
    date: post.date,
    excerpt: preview.excerpt,
    image: post.image,
    imageAlt: content.imageAlt,
    seoDescription: content.seoDescription,
    seoTitle: content.seoTitle,
    slug: post.slug,
    tags: content.tags,
    title: preview.title,
  };
}

export function getBlogArticle(locale: Locale, slug: string) {
  const localizedContent = getBlogArticleContent(locale, slug);
  if (!localizedContent) return undefined;

  return assembleLocalizedArticle(locale, localizedContent);
}
