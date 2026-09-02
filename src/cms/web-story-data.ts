import type { WebStory } from "../payload-types.ts";
import { mapCmsMedia } from "./media-data.ts";
import { normalizeStoryLink } from "./web-story-link.ts";

export type PublicWebStorySlide = {
  artworkLayers: {
    height: number;
    objectFit: "contain" | "cover" | "fill";
    url: string;
    width: number;
    x: number;
    y: number;
    zIndex: number;
  }[];
  backgroundObjectFit: "contain" | "cover" | "fill";
  backgroundObjectPosition: string;
  cta?: { label: string; url: string };
  durationSeconds?: number;
  image: string;
  imageAlt: string;
  textBlocks: {
    color: string;
    fontSize: number;
    fontFamily:
      | "ABeeZee"
      | "AR One Sans"
      | "Abril Fatface"
      | "Aclonica"
      | "Acme"
      | "ADLaM Display"
      | "Alata"
      | "Arbutus Slab"
      | "Arial"
      | "Abyssinica SIL"
      | "Abel"
      | "Fauna One"
      | "Glacial Indifference"
      | "Playfair Display"
      | "Roboto";
    fontWeight: "300" | "400" | "500" | "600" | "700" | "800" | "900";
    height: number;
    kind: "body" | "heading";
    lineHeight: number;
    letterSpacing: number;
    text: string;
    textAlign: "center" | "end" | "left" | "right" | "start";
    width: number;
    x: number;
    y: number;
    zIndex: number;
  }[];
};

export type PublicWebStory = {
  posterImage: string;
  posterLandscape?: string;
  posterSquare?: string;
  publisherLogo: string;
  seoDescription: string;
  seoTitle: string;
  slides: PublicWebStorySlide[];
  slug: string;
  sortOrder: number;
  title: string;
};

export type PublicWebStoryCard = Pick<
  PublicWebStory,
  "posterImage" | "slug" | "title"
>;

export function mapCmsWebStoryCard(
  document: Pick<WebStory, "posterImage" | "slug" | "title">,
): PublicWebStoryCard {
  return {
    posterImage: mapCmsMedia(document.posterImage, "Web Story poster").url,
    slug: document.slug,
    title: document.title.trim(),
  };
}

export function mapCmsWebStory(document: WebStory): PublicWebStory {
  const card = mapCmsWebStoryCard(document);
  const publisherLogo = mapCmsMedia(
    document.publisherLogo,
    "Web Story publisher logo",
  );

  return {
    ...card,
    ...(document.posterLandscape
      ? {
          posterLandscape: mapCmsMedia(
            document.posterLandscape,
            "Web Story landscape poster",
          ).url,
        }
      : {}),
    ...(document.posterSquare
      ? {
          posterSquare: mapCmsMedia(
            document.posterSquare,
            "Web Story square poster",
          ).url,
        }
      : {}),
    publisherLogo: publisherLogo.url,
    seoDescription: document.seo?.description?.trim() ?? "",
    seoTitle: document.seo.title.trim(),
    slides: document.slides.map((slide, index) => {
      const image = mapCmsMedia(slide.image, `Web Story slide ${index + 1}`);
      const artworkLayers = (slide.artworkLayers ?? []).map((item, artworkIndex) => {
        const mapped = mapCmsMedia(
          item.image,
          `Web Story slide ${index + 1} artwork ${artworkIndex + 1}`,
        );
        return {
          height: item.height,
          objectFit: item.objectFit,
          url: mapped.url,
          width: item.width,
          x: item.x,
          y: item.y,
          zIndex: item.zIndex,
        };
      });
      const ctaLabel = slide.ctaLabel?.trim();
      const ctaUrl = slide.ctaUrl?.trim();

      return {
        artworkLayers,
        backgroundObjectFit: slide.backgroundObjectFit,
        backgroundObjectPosition: slide.backgroundObjectPosition,
        ...(ctaLabel && ctaUrl
          ? { cta: { label: ctaLabel, url: normalizeStoryLink(ctaUrl) } }
          : {}),
        ...(typeof slide.durationSeconds === "number"
          ? { durationSeconds: slide.durationSeconds }
          : {}),
        image: image.url,
        imageAlt: slide.imageAlt.trim(),
        textBlocks: (slide.textBlocks ?? []).map((block) => ({
          color: block.textColor,
          fontFamily: block.fontFamily,
          fontSize: block.fontSize,
          fontWeight: block.fontWeight,
          height: block.height,
          kind: block.kind,
          lineHeight: block.lineHeight,
          letterSpacing: block.letterSpacing,
          text: block.text.trim(),
          textAlign: block.textAlign,
          width: block.width,
          x: block.x,
          y: block.y,
          zIndex: block.zIndex,
        })),
      };
    }),
    sortOrder: document.sortOrder,
  };
}
