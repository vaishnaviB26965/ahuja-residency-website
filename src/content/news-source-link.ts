import type { PostBlock } from "./post-content.ts";

/** News editors add a final source paragraph; the archive reuses its link. */
export function getNewsSourceLink(blocks: readonly PostBlock[]) {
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
    return { href: url.href, label: link.text };
  } catch {
    return undefined;
  }
}
