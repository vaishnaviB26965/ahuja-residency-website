import { PageIntroNew } from "@/app/(frontend)/[locale]/_components/PageIntroNew";
import { queryWebStoryCards } from "@/cms/queries/web-stories";
import type { Metadata } from "next";

import { SiteFooter } from "@/app/(frontend)/[locale]/_components/SiteFooter";
import { SiteHeader } from "@/app/(frontend)/[locale]/_components/SiteHeader";
import { queryPageEditor } from "@/cms/queries/page-editor";
import { querySiteSettings } from "@/cms/queries/site-settings";
import { mapCmsSiteShell } from "@/cms/site-settings-data";
import { getEnglishOnlyPageMetadata } from "@/i18n/page-metadata";
import { readPublicWebStorySlugs } from "@/i18n/public-web-story-routes";
import { WebStoryArchive } from "./_components/WebStoryArchive";

export async function generateMetadata(): Promise<Metadata> {
  const content = await queryPageEditor("web-story-archive", "en");
  return getEnglishOnlyPageMetadata({
    metadata: {
      ...content.metadata,
    },
    path: "/web-stories/",
  });
}

export default async function WebStoriesPage() {
  const [stories, settings] = await Promise.all([
    readPublicWebStorySlugs().then(queryWebStoryCards),
    querySiteSettings("en"),
  ]);
  const content = await queryPageEditor("web-story-archive", "en");

  return (
    <>
      <SiteHeader
        showLanguageSwitcher={false}
        settings={mapCmsSiteShell(settings)}
      />
      <main
        className="blog-design-system min-h-[70vh] bg-page"
        id="main-content"
      >
        <PageIntroNew
          description={content.description}
          eyebrow={content.eyebrow}
          title={content.title}
        />
        <div className="mx-auto max-w-[83rem] px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(2.5rem,5vw,4.5rem)]">
          <div className={undefined}>
            <WebStoryArchive stories={stories} />
          </div>
        </div>
      </main>
      <SiteFooter locale="en" />
    </>
  );
}
