import type { PublicPost } from "@/cms/post-data";
import {
  queryDraftPost,
  queryPublishedPost,
  queryPosts,
} from "@/cms/queries/posts";
import type { Locale } from "@/i18n/locales";
import {
  isPublicPostSlug,
  readPublicPostSlugs,
} from "@/i18n/public-post-routes";
import { BLOG_POSTS_PER_PAGE } from "./pagination";

export type BlogArticle = PublicPost;
export type BlogListingPost = PublicPost;

export const BLOG_PAGE_COUNT = 6;

export async function getBlogListingPosts(locale: Locale) {
  return queryPosts(locale, "blog", await readPublicPostSlugs());
}

export async function getBlogPage(page: number, locale: Locale) {
  const start = (page - 1) * BLOG_POSTS_PER_PAGE;
  return (await getBlogListingPosts(locale)).slice(
    start,
    start + BLOG_POSTS_PER_PAGE,
  );
}

export async function getPost(locale: Locale, slug: string) {
  const preview = await queryDraftPost(locale, slug);
  if (preview.mode === "preview") return preview.data;
  if (!(await isPublicPostSlug(slug))) return;
  return queryPublishedPost(locale, slug);
}
