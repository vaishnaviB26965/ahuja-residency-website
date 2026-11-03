import type { Metadata } from "next";
import { PageIntroNew } from "@/app/(frontend)/[locale]/_components/PageIntroNew";
import { queryWebStoryCards } from "@/cms/queries/web-stories";
import { resolveDesignReview } from "@/design-review";
import { readPublicWebStorySlugs } from "@/i18n/public-web-story-routes";
import { getEnglishOnlyPageMetadata } from "@/i18n/page-metadata";
import { SiteFooter } from "@/app/(frontend)/[locale]/_components/SiteFooter";
import { SiteHeader } from "@/app/(frontend)/[locale]/_components/SiteHeader";
import { querySiteSettings } from "@/cms/queries/site-settings";
import { mapCmsSiteShell } from "@/cms/site-settings-data";
import { WebStoryArchive } from "./_components/WebStoryArchive";
import { queryPageEditor } from "@/cms/queries/page-editor";

export async function generateMetadata(): Promise<Metadata> {
  const content = await queryPageEditor("web-story-archive", "en");
  return getEnglishOnlyPageMetadata({
    metadata: {
      ...content.metadata,
    },
    path: "/web-stories/",
  });
}

export default async function WebStoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ design?: string | string[] }>;
}) {
  const [stories, query, settings] = await Promise.all([
    readPublicWebStorySlugs().then(queryWebStoryCards),
    searchParams,
    querySiteSettings("en"),
  ]);
  const review = resolveDesignReview(query.design);
  const content = await queryPageEditor("web-story-archive", "en");
  const usesNewDesign = review.design === "new";

  return (
    <>
      <SiteHeader showLanguageSwitcher={false} settings={mapCmsSiteShell(settings)} />
      <main
        className={
          usesNewDesign
            ? "blog-design-system min-h-[70vh] bg-page"
            : "min-h-[70vh] px-5 py-24 sm:px-8"
        }
        id="main-content"
      >
        {usesNewDesign ? (
          <PageIntroNew
            description={content.description}
            eyebrow={content.eyebrow}
            title={content.title}
          />
        ) : null}
        <div
          className={
            usesNewDesign
              ? "mx-auto max-w-[83rem] px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(2.5rem,5vw,4.5rem)]"
              : "mx-auto max-w-[1320px]"
          }
        >
          {!usesNewDesign ? (
            <>
              <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase">
                {content.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-5xl leading-tight text-brand sm:text-6xl">
                {content.title}
              </h1>
            </>
          ) : null}
          <div className={usesNewDesign ? undefined : "mt-12"}>
            <WebStoryArchive
              design={review.enabled ? review.design : undefined}
              stories={stories}
            />
          </div>
        </div>
      </main>
      <SiteFooter locale="en" />
    </>
  );
}
