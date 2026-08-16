import {
  getNewsPost as getLocalizedNewsPost,
  getNewsPosts as getLocalizedNewsPosts,
  type NewsPostContent,
} from "@/content/news-posts";
import type { PostBlock } from "@/content/post-content";
import type { Locale } from "@/i18n/locales";

export type NewsPost = Omit<NewsPostContent, "blocks"> & {
  blocks: PostBlock[];
};

export const newsPostSlugs = getLocalizedNewsPosts("en").map(
  (post) => post.slug,
);

export function getNewsPosts(locale: Locale) {
  return getLocalizedNewsPosts(locale) as readonly NewsPost[];
}

export function getNewsPost(locale: Locale, slug: string) {
  return getLocalizedNewsPost(locale, slug) as NewsPost | undefined;
}
