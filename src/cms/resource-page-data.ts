import type { Faq, Page, Testimonial } from "../payload-types.ts";
import { mapCmsMedia, type PublicImage } from "./media-data.ts";

export type PublicResourcePageBase = {
  heroImage: PublicImage;
  pageKey: Page["pageKey"];
  seoDescription: string;
  seoTitle: string;
  title: string;
};

export type PublicGalleryPage = PublicResourcePageBase & {
  galleryGroups: {
    images: PublicImage[];
    key: "hotels" | "apartments";
    title: string;
  }[];
  pageKey: "our-gallery";
};

export type PublicFaqPage = PublicResourcePageBase & {
  faqGroups: {
    items: { answer: string; question: string }[];
    key: "hotel-suites" | "service-apartments";
    openFirst: boolean;
    title: string;
  }[];
  pageKey: "faqs";
};

export type PublicTestimonialsPage = PublicResourcePageBase & {
  introduction: { overline: string; title: string };
  pageKey: "testimonials";
  sideImage: PublicImage;
  testimonials: {
    author: string;
    location: string;
    quote: string;
  }[];
};

export type PublicResourcePage =
  | PublicFaqPage
  | PublicGalleryPage
  | PublicTestimonialsPage;

function requireRelationship<T extends { id: number }>(
  value: number | T,
  label: string,
) {
  if (typeof value === "number") {
    throw new Error(`${label} relationship was not populated`);
  }
  return value;
}

export function mapCmsResourcePage(document: Page): PublicResourcePage {
  const base: PublicResourcePageBase = {
    heroImage: mapCmsMedia(document.heroImage, "Hero image"),
    pageKey: document.pageKey,
    seoDescription: document.seo.description,
    seoTitle: document.seo.title,
    title: document.title,
  };

  if (document.pageKey === "our-gallery") {
    if (!document.galleryGroups?.length) {
      throw new Error("our-gallery: Gallery groups are missing");
    }
    return {
      ...base,
      galleryGroups: document.galleryGroups.map((group) => ({
        images: group.images.map((image, index) =>
          mapCmsMedia(image, `${group.key} image ${index + 1}`),
        ),
        key: group.key,
        title: group.title,
      })),
      pageKey: "our-gallery",
    };
  }

  if (document.pageKey === "faqs") {
    if (!document.faqGroups?.length) {
      throw new Error("faqs: FAQ groups are missing");
    }
    return {
      ...base,
      faqGroups: document.faqGroups.map((group) => ({
        items: group.items.map((item, index) => {
          const faq = requireRelationship<Faq>(
            item,
            `${group.key} FAQ ${index + 1}`,
          );
          return { answer: faq.answer, question: faq.question };
        }),
        key: group.key,
        openFirst: group.openFirst ?? false,
        title: group.title,
      })),
      pageKey: "faqs",
    };
  }

  if (!document.introduction || !document.sideImage) {
    throw new Error("testimonials: Introduction or side image is missing");
  }
  if (!document.testimonialItems?.length) {
    throw new Error("testimonials: Testimonial relationships are missing");
  }

  return {
    ...base,
    introduction: document.introduction,
    pageKey: "testimonials",
    sideImage: mapCmsMedia(document.sideImage, "Testimonial side image"),
    testimonials: document.testimonialItems.map((item, index) => {
      const testimonial = requireRelationship<Testimonial>(
        item,
        `Testimonial ${index + 1}`,
      );
      return {
        author: testimonial.author,
        location: testimonial.location?.trim() ?? "",
        quote: testimonial.quote,
      };
    }),
  };
}
