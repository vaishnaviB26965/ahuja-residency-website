import blogSnapshot from "./blog-content.generated.json";
import type { PostBlock } from "./content-types";
import { BLOG_POSTS_PER_PAGE } from "./pagination";

type BlogPost = {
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

export const blogPosts = blogSnapshot as readonly BlogPost[];

export const BLOG_PAGE_COUNT = Math.ceil(blogPosts.length / BLOG_POSTS_PER_PAGE);

export function getBlogPage(page: number) {
  const start = (page - 1) * BLOG_POSTS_PER_PAGE;
  return blogPosts.slice(start, start + BLOG_POSTS_PER_PAGE);
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
