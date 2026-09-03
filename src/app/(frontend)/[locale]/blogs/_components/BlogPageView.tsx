import type { BlogPageContent } from "@/content/blog-page";
import type { SiteDesign } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { PageIntroNew } from "../../_components/PageIntroNew";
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
        <PageIntroNew
          description={content.redesign.description}
          title={content.redesign.title}
        />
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
