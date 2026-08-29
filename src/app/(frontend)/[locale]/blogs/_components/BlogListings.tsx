import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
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
    if (typeof previous === "number" && page - previous > 1) {
      items.push("ellipsis");
    }
    items.push(page);
  }
  return items;
}

const pageLinkClassName =
  "flex h-10 min-w-10 items-center justify-center rounded-full border border-rule bg-white px-3 text-brand transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export async function BlogListings({
  locale,
  page,
}: {
  locale: Locale;
  page: number;
}) {
  const posts = await getBlogPage(page, locale);
  const t = await getTranslations({ locale, namespace: "blog" });

  return (
    <section
      aria-label={t("listingLabel")}
      className="px-5 py-[60px] sm:px-8 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1000px] space-y-10">
        {posts.map((post, index) => (
          <article
            className="content-scroll-reveal grid md:grid-cols-2"
            key={post.slug}
          >
            <h2 className="sr-only">{post.title}</h2>
            <Link
              aria-label={t("readPost", { title: post.title })}
              className="relative block aspect-[16/9] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={`/blogs/${post.slug}/`}
            >
              <Image
                alt=""
                className="object-cover transition-transform duration-500 hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(min-width: 48rem) 500px, calc(100vw - 40px)"
                src={post.image}
              />
            </Link>
            <div className="pt-5 md:p-10">
              <p className="text-base leading-[1.7] text-ink">
                {post.excerpt}
              </p>
              <Link
                className="mt-2.5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#16477e] px-5 text-sm text-white uppercase transition-colors hover:bg-[#2e5f8f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:mt-5"
                href={`/blogs/${post.slug}/`}
              >
                {t("readMore")} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <nav
        aria-label={t("paginationLabel")}
        className="mx-auto mt-16 flex max-w-[1000px] justify-center gap-2"
      >
        {page > 1 ? (
          <Link
            aria-label={t("previousPage")}
            className={pageLinkClassName}
            href={pageHref(page - 1)}
          >
            ←
          </Link>
        ) : null}
        {paginationItems(page).map((item, index) =>
          item === "ellipsis" ? (
            <span
              aria-hidden="true"
              className="flex h-10 items-center px-1 text-muted"
              key={`ellipsis-${index}`}
            >
              …
            </span>
          ) : item === page ? (
            <span
              aria-current="page"
              aria-label={t("pageLabel", { page: item })}
              className="flex h-10 min-w-10 items-center justify-center rounded-full bg-brand px-3 text-white"
              key={item}
            >
              {item}
            </span>
          ) : (
            <Link
              aria-label={t("pageLabel", { page: item })}
              className={pageLinkClassName}
              href={pageHref(item)}
              key={item}
            >
              {item}
            </Link>
          ),
        )}
        {page < BLOG_PAGE_COUNT ? (
          <Link
            aria-label={t("nextPage")}
            className={pageLinkClassName}
            href={pageHref(page + 1)}
          >
            →
          </Link>
        ) : null}
      </nav>
    </section>
  );
}
