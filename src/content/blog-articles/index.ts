import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
} from "@/i18n/localized-content";
import type { PostBlock } from "@/content/post-content";

import englishArticlesJson from "./en.json";
import japaneseArticlesJson from "./ja.json";

export type BlogArticleContent = {
  blocks: PostBlock[];
  imageAlt: string;
  seoDescription: string;
  seoTitle: string;
  slug: string;
  tags: string[];
};

const englishArticles = englishArticlesJson as BlogArticleContent[];
const japaneseArticles = japaneseArticlesJson as BlogArticleContent[];

const articleContentBySlug = new Map<
  string,
  LocalizedContent<BlogArticleContent>
>(
  englishArticles.map((englishArticle, index) => {
    const japaneseArticle = japaneseArticles[index];
    if (!japaneseArticle || japaneseArticle.slug !== englishArticle.slug) {
      throw new Error(`Japanese Blog article is missing for ${englishArticle.slug}`);
    }
    return [
      englishArticle.slug,
      { en: englishArticle, ja: japaneseArticle },
    ];
  }),
);

if (
  articleContentBySlug.size !== englishArticles.length ||
  japaneseArticles.length !== englishArticles.length
) {
  throw new Error("Blog article content must contain unique English–Japanese pairs");
}

export const blogArticleContentSlugs = [...articleContentBySlug.keys()];

export function getBlogArticleContent(locale: Locale, slug: string) {
  const content = articleContentBySlug.get(slug);
  return content ? getLocalizedContent(content, locale) : undefined;
}
