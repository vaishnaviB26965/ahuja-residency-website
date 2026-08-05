import blogSnapshot from "./blog-content.generated.json";

export type BlogInline = {
  bold?: true;
  href?: string;
  italic?: true;
  text: string;
};

export type BlogBlock =
  | { content: BlogInline[]; type: "paragraph" }
  | { content: BlogInline[]; level: 2 | 3; type: "heading" }
  | { items: BlogInline[][]; ordered: boolean; type: "list" }
  | { rows: BlogInline[][][]; type: "table" };

type BlogPost = {
  blocks: BlogBlock[];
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

const BLOG_POSTS_PER_PAGE = 9;
export const BLOG_PAGE_COUNT = Math.ceil(blogPosts.length / BLOG_POSTS_PER_PAGE);

export function getBlogPage(page: number) {
  const start = (page - 1) * BLOG_POSTS_PER_PAGE;
  return blogPosts.slice(start, start + BLOG_POSTS_PER_PAGE);
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
