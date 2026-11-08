import { getTranslations } from "next-intl/server";

import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { BLOG_PAGE_COUNT, getBlogPage } from "../data";
import { PostListingCardNew } from "./PostListingCardNew";

function pageHref(page: number) {
  const href = page === 1 ? "/blogs/" : `/blogs/page/${page}/`;
  return href;
}

const redesignPaginationLinkClassName =
  "max-w-full border border-brand px-[min(2.25rem,8vw)] py-4 text-center text-[0.8125rem] font-semibold tracking-[0.08em] text-brand uppercase transition-colors hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

export async function BlogListings({
  categoryLabel,
  locale,
  morePostsLabel,
  page,
  previousPostsLabel,
}: {
  categoryLabel: string;

  locale: Locale;
  morePostsLabel: string;
  page: number;
  previousPostsLabel: string;
}) {
  const [posts, t] = await Promise.all([
    getBlogPage(page, locale),
    getTranslations({ locale, namespace: "blog" }),
  ]);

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
            href={pageHref(page - 1)}
          >
            {previousPostsLabel}
          </Link>
        ) : null}
        {page < BLOG_PAGE_COUNT ? (
          <Link
            aria-label={t("nextPage")}
            className={redesignPaginationLinkClassName}
            href={pageHref(page + 1)}
          >
            {morePostsLabel}
          </Link>
        ) : null}
      </nav>
    </section>
  );
}
