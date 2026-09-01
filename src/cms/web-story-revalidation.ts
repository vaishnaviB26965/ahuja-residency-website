import type { WebStory } from "../payload-types.ts";

type RevalidatableWebStory = Pick<WebStory, "_status" | "slug">;

export const WEB_STORIES_CACHE_TAG = "published-web-stories";
export const WEB_STORY_DETAIL_REVALIDATION_PATTERN =
  "/(web-stories)/web-stories/[slug]";

export function getWebStoryRevalidationPaths(
  document: RevalidatableWebStory,
  previousDocument?: RevalidatableWebStory,
) {
  if (
    document._status !== "published" &&
    previousDocument?._status !== "published"
  ) {
    return [];
  }

  return [
    "/web-stories/",
    `/web-stories/${document.slug}/`,
    ...(previousDocument?.slug && previousDocument.slug !== document.slug
      ? [`/web-stories/${previousDocument.slug}/`]
      : []),
    "/sitemap.xml",
  ];
}

export function getAllWebStoryRevalidationPaths() {
  return ["/web-stories/", "/sitemap.xml"];
}
