import type { Metadata } from "next";
import { queryPublishedWebStories } from "@/cms/queries/web-stories";
import { readPublicWebStorySlugs } from "@/i18n/public-web-story-routes";
import { getEnglishOnlyPageMetadata } from "@/i18n/page-metadata";
import { SiteFooter } from "@/app/(frontend)/[locale]/_components/SiteFooter";
import { SiteHeader } from "@/app/(frontend)/[locale]/_components/SiteHeader";
import { WebStoryArchive } from "./_components/WebStoryArchive";

export function generateMetadata(): Metadata {
  return getEnglishOnlyPageMetadata({
    metadata: {
      description:
        "Explore visual travel, stay, dining and event stories from Ahuja Residences.",
      title: "Web Stories - Ahuja Residences",
    },
    path: "/web-stories/",
  });
}

export default async function WebStoriesPage() {
  const stories = await queryPublishedWebStories(
    await readPublicWebStorySlugs(),
  );

  return (
    <>
      <SiteHeader showLanguageSwitcher={false} />
      <main id="main-content" className="min-h-[70vh] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-[1320px]">
          <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase">
            Ahuja Residences
          </p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-brand sm:text-6xl">
            Web Stories
          </h1>
          <div className="mt-12">
            <WebStoryArchive stories={stories} />
          </div>
        </div>
      </main>
      <SiteFooter locale="en" />
    </>
  );
}
