import { queryResourcePage } from "@/cms/queries/resource-pages";
import { querySiteSettings } from "@/cms/queries/site-settings";
import { mapCmsContactCta } from "@/cms/site-settings-data";
import { getGalleryContent } from "@/content/gallery";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../_components/ContactCta";
import { PageIntroNew } from "../_components/PageIntroNew";
import { GalleryTabs } from "./GalleryTabs";

type GalleryPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: GalleryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const page = await queryResourcePage(locale, "our-gallery");
  if (!page || page.pageKey !== "our-gallery") notFound();

  return getLocalizedPageMetadata({
    locale,
    metadata: { description: page.seoDescription, title: page.seoTitle },
    path: "/our-gallery/",
  });
}

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { locale } = await params;
  const [page, settings] = await Promise.all([
    queryResourcePage(locale, "our-gallery"),
    querySiteSettings(locale),
  ]);
  if (!page || page.pageKey !== "our-gallery") notFound();
  const contact = mapCmsContactCta(settings);
  const interfaceCopy = (await getGalleryContent(locale)).gallery;
  const hotelGroup = page.galleryGroups.find(({ key }) => key === "hotels");
  const apartmentGroup = page.galleryGroups.find(
    ({ key }) => key === "apartments",
  );
  if (!hotelGroup || !apartmentGroup) notFound();

  return (
    <main className="blog-design-system bg-page" id="main-content">
      <PageIntroNew description={page.seoDescription} title={page.title} />
      <section
        aria-labelledby="gallery-title"
        className="px-[clamp(1.25rem,4vw,3.5rem)] pt-[clamp(2rem,4vw,3.5rem)]"
      >
        <h2 className="sr-only" id="gallery-title">
          {interfaceCopy.title}
        </h2>
        <div className="mx-auto max-w-[1320px]">
          <GalleryTabs
            apartmentImages={apartmentGroup.images}
            content={interfaceCopy}

            hotelImages={hotelGroup.images}
          />
        </div>
      </section>
      <ContactCta {...contact} />
    </main>
  );
}
