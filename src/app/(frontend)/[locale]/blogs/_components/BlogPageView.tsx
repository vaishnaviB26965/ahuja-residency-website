import type { BlogPageContent } from "@/content/blog-page";
import type { SiteDesign } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { PageHero } from "../../_components/PageHero";
import { ArticleSections } from "./ArticleSections";
import { BlogListings } from "./BlogListings";
import "./blog-new.css";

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
      className={usesNewDesign ? "blog-design-system blog-archive-new" : undefined}
      id="main-content"
    >
      {usesNewDesign ? (
        <PageIntroNew
          description={content.redesign.description}
          title={content.redesign.title}
        />
      ) : (
        <PageHero title={content.title} />
      )}
      {usesNewDesign ? <ArticleSections activeSection="blogs" locale={locale} /> : null}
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
