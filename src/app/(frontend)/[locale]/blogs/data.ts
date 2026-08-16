import {
  getBlogArticleContent,
  type BlogArticleContent,
} from "@/content/blog-articles";
import {
  getBlogPreviews,
  type BlogPreview,
} from "@/content/blog-previews";
import type { PostBlock } from "@/content/post-content";
import type { Locale } from "@/i18n/locales";
import blogSnapshot from "./blog-content.generated.json";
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

const articleSources = blogSnapshot as readonly BlogArticle[];
const articleSourceBySlug = new Map(
  articleSources.map((article) => [article.slug, article]),
);

if (articleSourceBySlug.size !== articleSources.length) {
  throw new Error("Blog article slugs must be unique");
}

export const blogArticleSlugs = getBlogPreviews("en").map(
  (preview) => preview.slug,
);

export const BLOG_PAGE_COUNT = Math.ceil(
  blogArticleSlugs.length / BLOG_POSTS_PER_PAGE,
);

function getArticleSource(slug: string) {
  const source = articleSourceBySlug.get(slug);
  if (!source) throw new Error(`Blog article source is missing for ${slug}`);
  return source;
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

  if (previews.length !== articleSourceBySlug.size) {
    throw new Error(
      `Blog preview count does not match article count for ${locale}`,
    );
  }

  return previews.map((preview) => {
    const source = getArticleSource(preview.slug);

    return { date: source.date, image: source.image, ...preview };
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
  const source = getArticleSource(content.slug);
  const preview = getPreview(locale, content.slug);

  return {
    blocks: content.blocks,
    date: source.date,
    excerpt: preview.excerpt,
    image: source.image,
    imageAlt: content.imageAlt,
    seoDescription: content.seoDescription,
    seoTitle: content.seoTitle,
    slug: source.slug,
    tags: content.tags,
    title: preview.title,
  };
}

export function getBlogArticle(locale: Locale, slug: string) {
  const localizedContent = getBlogArticleContent(locale, slug);
  if (localizedContent) {
    return assembleLocalizedArticle(locale, localizedContent);
  }

  if (locale === "ja") return undefined;

  const source = articleSourceBySlug.get(slug);
  return source ? { ...source, ...getPreview("en", slug) } : undefined;
}
