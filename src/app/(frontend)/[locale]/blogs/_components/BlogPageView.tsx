import type { BlogPageContent } from "@/content/blog-page";
import type { SiteDesign } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { PageHero } from "../../_components/PageHero";
import { BlogListings } from "./BlogListings";

export function BlogPageView({
  content,
  design,
  locale,
  page,
}: {
  content: BlogPageContent;
  design?: SiteDesign;
  locale: Locale;
  page: number;
}) {
  const usesNewDesign = design === "new";

  return (
    <main
      className={usesNewDesign ? "blog-design-system" : undefined}
      id="main-content"
    >
      {usesNewDesign ? (
        <section className="border-b border-rule bg-page px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(1.875rem,3.2vw,2.875rem)] text-center">
          <div className="mx-auto max-w-[40rem]">
            <h1 className="font-display text-[clamp(1.875rem,3.6vw,2.875rem)] leading-[1.08] font-light tracking-[-0.015em] text-balance text-ink">
              {content.redesign.title}
            </h1>
            <p className="mt-4 text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-pretty text-[#3c4753]">
              {content.redesign.description}
            </p>
          </div>
        </section>
      ) : (
        <PageHero title={content.title} />
      )}
      <BlogListings
        categoryLabel={content.redesign.categoryLabel}
        design={design}
        locale={locale}
        morePostsLabel={content.redesign.morePostsLabel}
        page={page}
        previousPostsLabel={content.redesign.previousPostsLabel}
      />
    </main>
  );
}
