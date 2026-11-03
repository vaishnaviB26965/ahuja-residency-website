import type { Homepage } from "../payload-types.ts";
import { mapCmsMedia } from "./media-data.ts";

export const HOMEPAGE_CACHE_TAG = "published-homepage";

export function mapCmsHomepage(doc: Homepage) {
  const { hero, story, stayTypes, managedHousing, properties, expectations, testimonials, journeys, faqs } = doc;
  if (!hero?.slides?.length || !story?.title || !stayTypes?.items?.length || !managedHousing?.title || !properties?.title || !expectations?.title || !testimonials?.title || !journeys?.items?.length || !faqs?.title) {
    throw new Error("Publish complete homepage content in both languages before serving the new homepage.");
  }
  const content = {
    hero: {
      ...hero,
      slides: hero.slides.map(slide => ({ ...slide, image: mapCmsMedia(slide.image, "Homepage banner").url })),
    },
    story: { ...story, statistics: story.statistics ?? [], press: (story.press ?? []).map(item => ({ ...item, image: mapCmsMedia(item.image, "Press logo").url })) },
    stayTypes: { ...stayTypes, items: stayTypes.items },
    managedHousing: { ...managedHousing, href: "/managed-housing/", items: managedHousing.items ?? [] },
    properties,
    expectations: { ...expectations, items: expectations.items ?? [] },
    testimonials: { ...testimonials, items: testimonials.items ?? [] },
    journeys: { ...journeys, items: journeys.items },
    faqs,
  };
  return {
    content,
    media: {
      stayTypes: stayTypes.items.map(item => mapCmsMedia(item.image, "Stay type image").url),
      managedHousing: mapCmsMedia(managedHousing.image, "Managed housing image").url,
      journeys: journeys.items.map(item => mapCmsMedia(item.image, "Dining and events image").url),
    },
  };
}

export type HomepageContent = ReturnType<typeof mapCmsHomepage>["content"];
export type HomepageMedia = ReturnType<typeof mapCmsHomepage>["media"];
