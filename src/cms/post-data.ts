import type { PostBlock, PostInline } from "../content/post-content.ts";
import type { Post } from "../payload-types.ts";
import { mapCmsMedia } from "./media-data.ts";

export type PublicPost = {
  author: string;
  blocks: PostBlock[];
  date: string;
  excerpt: string;
  redesignExcerpt?: string;
  image: string;
  imageAlt: string;
  postType: Post["postType"];
  seoDescription: string;
  seoTitle: string;
  slug: string;
  tags: string[];
  title: string;
};

export function mapCmsPost(document: Post): PublicPost {
  const image = mapCmsMedia(document.featuredImage, "Featured image");

  if (document.postType === "news" && !document.author?.trim()) {
    throw new Error(`${document.slug}: News author is missing`);
  }

  return {
    author: document.author?.trim() ?? "",
    blocks: document.content.map(mapPostBlock),
    date: document.publishedAt,
    excerpt: document.excerpt,
    ...(document.redesignExcerpt?.trim() ? { redesignExcerpt: document.redesignExcerpt } : {}),
    image: image.url,
    imageAlt: image.alt,
    postType: document.postType,
    seoDescription: document.seo.description,
    seoTitle: document.seo.title,
    slug: document.slug,
    tags: (document.tags ?? []).map(({ label }) => label),
    title: document.title,
  };
}

function mapPostBlock(block: Post["content"][number]): PostBlock {
  if (block.blockType === "paragraph") {
    return { content: mapInlineContent(block.content), type: "paragraph" };
  }

  if (block.blockType === "heading") {
    return {
      content: mapInlineContent(block.content),
      level: block.level === "2" ? 2 : 3,
      type: "heading",
    };
  }

  if (block.blockType === "list") {
    return {
      items: block.items.map(({ content }) => mapInlineContent(content)),
      ordered: block.ordered ?? false,
      type: "list",
    };
  }

  return {
    rows: block.rows.map(({ cells }) =>
      cells.map(({ content }) => mapInlineContent(content)),
    ),
    type: "table",
  };
}

type CmsPostInline = {
  bold?: boolean | null;
  href?: string | null;
  italic?: boolean | null;
  text: string;
};

function mapInlineContent(content: CmsPostInline[]): PostInline[] {
  return content.map(({ bold, href, italic, text }) => ({
    ...(bold ? { bold: true } : {}),
    ...(href ? { href } : {}),
    ...(italic ? { italic: true } : {}),
    text,
  }));
}
