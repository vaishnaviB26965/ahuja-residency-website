import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  addDesignReviewToHref,
  type SiteDesign,
} from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { BLOG_PAGE_COUNT, getBlogPage } from "../data";
import { PostListingCardNew } from "./PostListingCardNew";

function pageHref(page: number, design?: SiteDesign) {
  const href = page === 1 ? "/blogs/" : `/blogs/page/${page}/`;
  return design ? addDesignReviewToHref(href, design) : href;
}

function postHref(slug: string, design?: SiteDesign) {
  const href = `/blogs/${slug}/`;
  return design ? addDesignReviewToHref(href, design) : href;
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
const redesignPaginationLinkClassName =
  "max-w-full border border-brand px-[min(2.25rem,8vw)] py-4 text-center text-[0.8125rem] font-semibold tracking-[0.08em] text-brand uppercase transition-colors hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

export async function BlogListings({
  categoryLabel,
  design,
  locale,
  morePostsLabel,
  page,
  previousPostsLabel,
}: {
  categoryLabel: string;
  design?: SiteDesign;
  locale: Locale;
  morePostsLabel: string;
  page: number;
  previousPostsLabel: string;
}) {
  const [posts, t] = await Promise.all([
    getBlogPage(page, locale),
    getTranslations({ locale, namespace: "blog" }),
  ]);

  if (design === "new") {
    return (
      <section
        aria-label={t("listingLabel")}
        className="bg-page px-[clamp(1.25rem,4vw,3.5rem)] pt-[clamp(1.375rem,2.4vw,2rem)] pb-[clamp(3rem,5.4vw,5rem)]"
      >
        <div className="mx-auto grid max-w-[83rem] grid-cols-1 items-start gap-x-[clamp(1.25rem,2.2vw,2rem)] gap-y-[clamp(2rem,3.4vw,3.25rem)] min-[701px]:grid-cols-2 min-[1101px]:grid-cols-3">
          {posts.map((post, index) => (
            <PostListingCardNew
              accessibleLabel={t("readPost", { title: post.title })}
              categoryLabel={categoryLabel}
              eager={index === 0}
              key={post.slug}
              locale={locale}
              post={post}
              readLabel={t("readMore")}
            />
          ))}
        </div>

        <nav
          aria-label={t("paginationLabel")}
          className="mx-auto mt-[clamp(2.125rem,3.6vw,3.25rem)] flex max-w-[83rem] flex-wrap justify-center gap-3"
        >
          {page > 1 ? (
            <Link
              aria-label={t("previousPage")}
              className={redesignPaginationLinkClassName}
              href={pageHref(page - 1, design)}
            >
              {previousPostsLabel}
            </Link>
          ) : null}
          {page < BLOG_PAGE_COUNT ? (
            <Link
              aria-label={t("nextPage")}
              className={redesignPaginationLinkClassName}
              href={pageHref(page + 1, design)}
            >
              {morePostsLabel}
            </Link>
          ) : null}
        </nav>
      </section>
    );
  }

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
              href={postHref(post.slug, design)}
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
                href={postHref(post.slug, design)}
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
            href={pageHref(page - 1, design)}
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
              href={pageHref(item, design)}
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
            href={pageHref(page + 1, design)}
          >
            →
          </Link>
        ) : null}
      </nav>
    </section>
  );
}
