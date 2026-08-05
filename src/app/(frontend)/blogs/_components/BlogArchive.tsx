import Image from "next/image";
import Link from "next/link";
import { BLOG_PAGE_COUNT, getBlogPage } from "../data";

function pageHref(page: number) {
  return page === 1 ? "/blogs/" : `/blogs/page/${page}/`;
}

function paginationItems(currentPage: number) {
  const visiblePages = new Set([
    1,
    currentPage - 1,
    currentPage,
    currentPage + 1,
    BLOG_PAGE_COUNT,
  ]);
  const items: (number | "ellipsis")[] = [];

  for (let page = 1; page <= BLOG_PAGE_COUNT; page += 1) {
    if (!visiblePages.has(page)) continue;
    const previous = items.at(-1);
    if (typeof previous === "number" && page - previous > 1) items.push("ellipsis");
    items.push(page);
  }
  return items;
}

const pageLinkClassName =
  "flex h-10 min-w-10 items-center justify-center rounded-full border border-rule bg-white px-3 text-brand transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function BlogArchive({ page }: { page: number }) {
  const posts = getBlogPage(page);

  return (
    <section aria-label="Blog articles" className="px-5 py-[60px] sm:px-8 lg:py-[100px]">
      <div className="mx-auto max-w-[1000px] space-y-10">
        {posts.map((post, index) => (
          <article className="content-scroll-reveal grid md:grid-cols-2" key={post.slug}>
            <h2 className="sr-only">{post.title}</h2>
            <Link
              aria-label={`Read ${post.title}`}
              className="relative block aspect-[16/9] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={`/blogs/${post.slug}/`}
            >
              <Image
                alt={post.imageAlt || post.title}
                className="object-cover transition-transform duration-500 hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(min-width: 48rem) 500px, calc(100vw - 40px)"
                src={post.image}
              />
            </Link>
            <div className="pt-5 md:p-10">
              <p className="text-base leading-[1.7] text-ink">{post.excerpt}</p>
              <Link
                className="mt-2.5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#16477e] px-5 text-sm text-white uppercase transition-colors hover:bg-[#2e5f8f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:mt-5"
                href={`/blogs/${post.slug}/`}
              >
                Read more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <nav aria-label="Blog pages" className="mx-auto mt-16 flex max-w-[1000px] justify-center gap-2">
        {page > 1 ? (
          <Link aria-label="Previous blog page" className={pageLinkClassName} href={pageHref(page - 1)}>
            ←
          </Link>
        ) : null}
        {paginationItems(page).map((item, index) =>
          item === "ellipsis" ? (
            <span aria-hidden="true" className="flex h-10 items-center px-1 text-muted" key={`ellipsis-${index}`}>
              …
            </span>
          ) : item === page ? (
            <span
              aria-current="page"
              className="flex h-10 min-w-10 items-center justify-center rounded-full bg-brand px-3 text-white"
              key={item}
            >
              {item}
            </span>
          ) : (
            <Link className={pageLinkClassName} href={pageHref(item)} key={item}>
              {item}
            </Link>
          ),
        )}
        {page < BLOG_PAGE_COUNT ? (
          <Link aria-label="Next blog page" className={pageLinkClassName} href={pageHref(page + 1)}>
            →
          </Link>
        ) : null}
      </nav>
    </section>
  );
}
