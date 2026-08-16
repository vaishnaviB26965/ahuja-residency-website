import type { Locale } from "@/i18n/locales";
import {
  getLocalizedContent,
  type LocalizedContent,
  type LocalizedShape,
} from "@/i18n/localized-content";

import englishPosts from "./en.json";
import japanesePostsJson from "./ja.json";

export type NewsContent = LocalizedShape<typeof englishPosts>;
export type NewsPostContent = NewsContent["posts"][number];

const japanesePosts: NewsContent = japanesePostsJson;
const contentByLocale: LocalizedContent<NewsContent> = {
  en: englishPosts,
  ja: japanesePosts,
};

export function getNewsContent(locale: Locale) {
  return getLocalizedContent(contentByLocale, locale);
}

export function getNewsPosts(locale: Locale) {
  return getNewsContent(locale).posts;
}

export function getNewsPost(locale: Locale, slug: string) {
  return getNewsPosts(locale).find((post) => post.slug === slug);
}
