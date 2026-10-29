import type { PostBlock } from "./post-content.ts";

/** Display names for news sources whose link text is a bare address. */
const publicationNames: Record<string, string> = {
  "asiancommunitynews.com": "Asian Community News",
};

/** News with an external source article first, each group newest first. */
export function orderNewsBySource<T extends { blocks: readonly PostBlock[]; date: string }>(
  posts: readonly T[],
): T[] {
  return posts
    .map((post) => ({ hasSource: Boolean(getNewsSourceLink(post.blocks)), post }))
    .sort((a, b) =>
      Number(b.hasSource) - Number(a.hasSource) ||
      Date.parse(b.post.date) - Date.parse(a.post.date))
    .map(({ post }) => post);
}

/**
 * News editors add a final source paragraph; the archive reuses its link.
 * Link text that is just the address becomes a publication name to label
 * ("Read in …") instead of printing the URL.
 */
export function getNewsSourceLink(
  blocks: readonly PostBlock[],
): { href: string; label: string } | { href: string; publication: string } | undefined {
  const last = blocks.at(-1);
  if (last?.type !== "paragraph") return undefined;
  const links = last.content.filter((inline) => inline.href);
  if (links.length !== 1) return undefined;
  const link = links[0];
  try {
    const url = new URL(link.href!);
    if (url.protocol !== "https:" || url.username || url.password) return undefined;
    // A profile mention is not a source article or a public news post.
    if (url.hostname.endsWith("linkedin.com") && url.pathname.startsWith("/in/")) return undefined;
    if (/^(https?:\/\/|www\.)\S+$/i.test(link.text.trim())) {
      const host = url.hostname.replace(/^www\./, "");
      return { href: url.href, publication: publicationNames[host] ?? host };
    }
    return { href: url.href, label: link.text };
  } catch {
    return undefined;
  }
}
