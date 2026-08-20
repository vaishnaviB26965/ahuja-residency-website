import type { Metadata } from "next";
import { getGalleryContent } from "@/content/gallery";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../_components/ContactCta";
import { PageHero } from "../_components/PageHero";
import { apartmentGallery, galleryHeroImage, hotelGallery } from "./data";
import { GalleryTabs } from "./GalleryTabs";

type GalleryPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: GalleryPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: getGalleryContent(locale).metadata,
    path: "/our-gallery/",
  });
}

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { locale } = await params;
  const content = getGalleryContent(locale);

  return (
    <main id="main-content">
      <PageHero
        heightClassName="h-[340px]"
        image={galleryHeroImage}
        title={content.hero.title}
        titleClassName="text-[2.5rem] leading-none"
      />
      <section aria-labelledby="gallery-title" className="px-5 pt-16 lg:px-10 lg:pt-20">
        <h2 className="sr-only" id="gallery-title">
          {content.gallery.title}
        </h2>
        <div className="mx-auto max-w-[1320px]">
          <GalleryTabs
            apartmentImages={apartmentGallery}
            content={content.gallery}
            hotelImages={hotelGallery}
          />
        </div>
      </section>
      <ContactCta
        contactLabel={content.contact.contactLabel}
        description={content.contact.description}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        overline={content.contact.overline}
        title={content.contact.title}
      />
    </main>
  );
}
