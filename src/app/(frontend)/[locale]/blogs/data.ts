import {
  getBlogPreviews,
  type BlogPreview,
} from "@/content/blog-previews";
import type { Locale } from "@/i18n/locales";
import blogSnapshot from "./blog-content.generated.json";
import type { PostBlock } from "./content-types";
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

export type BlogListingPost = BlogPreview & { image: string };

function joinPreviews(locale: Locale) {
  const previews = getBlogPreviews(locale);

  if (previews.length !== articleSourceBySlug.size) {
    throw new Error(
      `Blog preview count does not match article count for ${locale}`,
    );
  }

  return previews.map((preview) => {
    const source = getArticleSource(preview.slug);

    return { image: source.image, ...preview };
  });
}

const listingsByLocale: Record<Locale, readonly BlogListingPost[]> = {
  en: joinPreviews("en"),
  ja: joinPreviews("ja"),
};

const englishBlogArticles = listingsByLocale.en.map((listing) => ({
  ...getArticleSource(listing.slug),
  ...listing,
}));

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

export function getBlogArticles(locale: Locale) {
  if (locale !== "en") {
    throw new Error(`Blog article bodies are not localized for ${locale}`);
  }

  return englishBlogArticles;
}

export function getBlogArticle(locale: Locale, slug: string) {
  if (locale !== "en") {
    return undefined;
  }

  return englishBlogArticles.find((article) => article.slug === slug);
}
