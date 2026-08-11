import type { PostBlock } from "../content-types";
import newsSnapshot from "./news-content.generated.json";

export type NewsPost = {
  author: string;
  blocks: PostBlock[];
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  seoDescription: string;
  seoTitle: string;
  slug: string;
  title: string;
};

export const newsPosts = newsSnapshot as readonly NewsPost[];

export function getNewsPost(slug: string) {
  return newsPosts.find((post) => post.slug === slug);
}
