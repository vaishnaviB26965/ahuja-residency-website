import { publicLocales } from "../i18n/locales.ts";
import type { Post } from "../payload-types.ts";

type RevalidatablePost = Pick<Post, "_status" | "slug">;

export const POSTS_CACHE_TAG = "published-posts";

export const POST_DETAIL_REVALIDATION_PATTERNS = [
  "/(frontend)/[locale]/blogs/[slug]",
] as const;

export function getPostRevalidationPaths(
  document: RevalidatablePost,
  previousDocument?: RevalidatablePost,
) {
  const paths = new Set<string>();

  if (
    document._status !== "published" &&
    previousDocument?._status !== "published"
  ) {
    return [];
  }

  for (const locale of publicLocales) {
    paths.add(`/${locale}`);
    paths.add(`/${locale}/blogs`);
    paths.add(`/${locale}/blogs/news`);
    paths.add(`/${locale}/blogs/${document.slug}`);
    if (previousDocument?.slug) {
      paths.add(`/${locale}/blogs/${previousDocument.slug}`);
    }
    for (let page = 2; page <= 6; page += 1) {
      paths.add(`/${locale}/blogs/page/${page}`);
    }
  }

  paths.add("/sitemap.xml");
  return [...paths];
}

export function getAllPostRevalidationPaths() {
  const paths = new Set<string>();
  for (const locale of publicLocales) {
    paths.add(`/${locale}`);
    paths.add(`/${locale}/blogs`);
    paths.add(`/${locale}/blogs/news`);
    for (let page = 2; page <= 6; page += 1) {
      paths.add(`/${locale}/blogs/page/${page}`);
    }
  }
  paths.add("/sitemap.xml");
  return [...paths];
}
