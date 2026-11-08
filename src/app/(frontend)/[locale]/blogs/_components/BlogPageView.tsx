import type { BlogPageContent } from "@/content/blog-page";

import type { Locale } from "@/i18n/locales";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { ArticleSections } from "./ArticleSections";
import { BlogListings } from "./BlogListings";
import "./blog-new.css";

export function BlogPageView({
  content,
  locale,
  page,
}: {
  content: BlogPageContent;

  locale: Locale;
  page: number;
}) {
  return (
    <main className="blog-design-system blog-archive-new" id="main-content">
      <PageIntroNew
        description={content.redesign.description}
        title={content.redesign.title}
      />
      <ArticleSections activeSection="blogs" locale={locale} />
      <BlogListings
        categoryLabel={content.redesign.categoryLabel}

        locale={locale}
        morePostsLabel={content.redesign.morePostsLabel}
        page={page}
        previousPostsLabel={content.redesign.previousPostsLabel}
      />
    </main>
  );
}
