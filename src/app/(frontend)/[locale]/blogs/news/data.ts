import type { PublicPost } from "@/cms/post-data";
import { queryPosts } from "@/cms/queries/posts";
import type { Locale } from "@/i18n/locales";
import { readPublicPostSlugs } from "@/i18n/public-post-routes";

export type NewsPost = PublicPost;

export async function getNewsPosts(locale: Locale) {
  return queryPosts(locale, "news", await readPublicPostSlugs());
}
