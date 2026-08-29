import type { BookingConfig } from "@/app/(frontend)/[locale]/_data/booking";
import type {
  PropertyContent,
  PropertyDetailBlock,
  PropertyImage,
} from "@/app/(frontend)/[locale]/_data/propertyContent";
import type {
  Amenity,
  City,
  Faq,
  Media,
  Property,
  Testimonial,
} from "@/payload-types";

export type PropertyPageData = {
  booking: BookingConfig | null;
  property: PropertyContent;
};

export function mapCmsPropertyPageData(document: Property): PropertyPageData {
  const city = requireCmsRelationship(document.city, "City");
  const heroImageFocalPoints = document.heroImageFocalPoints ?? [];
  if (
    heroImageFocalPoints.length > 0 &&
    heroImageFocalPoints.length !== document.heroImages.length
  ) {
    throw new Error(
      `${document.slug}: hero crop positions must match its hero images`,
    );
  }

  return {
    booking: mapBooking(document),
    property: {
      actionMode: document.booking.mode,
      city: city.name,
      detailBlocks: (document.detailBlocks ?? []).map(mapDetailBlock),
      faqs: (document.faqs ?? []).map((faq, index) => {
        const populated = requireCmsRelationship(faq, `FAQ ${index + 1}`);
        return {
          answer: populated.answer,
          question: populated.question,
        };
      }),
      featureGroups: (document.featureGroups ?? []).map((group, groupIndex) => ({
        items: group.amenities.map((amenity, amenityIndex) => {
          const populated = requireCmsRelationship(
            amenity,
            `Amenity ${groupIndex + 1}.${amenityIndex + 1}`,
          );
          return {
            icon:
              populated.icon === null || populated.icon === undefined
                ? ""
                : mapCmsImage(populated.icon, `${populated.name} icon`).url,
            label: populated.name,
          };
        }),
        title: group.title,
      })),
      floorPlans: (document.floorPlans ?? []).map((floorPlan, index) => ({
        description: floorPlan.description,
        image: mapCmsImage(floorPlan.image, `Floor plan ${index + 1}`).url,
        name: floorPlan.name,
      })),
      googleReviewsUrl: document.googleReviewsUrl ?? "",
      galleryImages: (document.galleryImages ?? []).map((image, index) =>
        mapCmsImage(image, `Gallery image ${index + 1}`),
      ),
      heroImages: document.heroImages.map((image, index) => {
        const mapped = mapCmsImage(image, `Hero image ${index + 1}`);
        const focalPoint = heroImageFocalPoints[index];
        return focalPoint
          ? { ...mapped, focalX: focalPoint.x, focalY: focalPoint.y }
          : mapped;
      }),
      mapEmbedUrl: document.mapEmbedUrl ?? "",
      name: document.name,
      propertyType: document.propertyType,
      relatedProperties: (document.relatedProperties ?? []).map(
        ({ propertyType, slug }) => ({ propertyType, slug }),
      ),
      roomTypes: (document.rooms ?? []).map((room, roomIndex) => ({
        description: room.description,
        features: (room.features ?? []).map(({ label }) => label),
        images: room.images.map((image, imageIndex) =>
          mapCmsImage(image, `Room ${roomIndex + 1} image ${imageIndex + 1}`),
        ),
        name: room.name,
      })),
      seo: {
        description: document.seo.description,
        image: mapCmsImage(document.seo.image, "SEO image").url,
        title: document.seo.title,
      },
      slug: document.slug,
      sourceName: "Payload CMS",
      sourceUrl: "",
      summary: document.summary,
      surroundings: (document.nearbyGroups ?? []).map((group) => ({
        heading: group.heading,
        items: group.places.map(({ distance, name }) => ({ distance, name })),
      })),
      testimonials: (document.testimonials ?? []).map((testimonial, index) => {
        const populated = requireCmsRelationship(
          testimonial,
          `Testimonial ${index + 1}`,
        );
        return {
          author: populated.author,
          quote: populated.quote,
          rating: populated.rating ?? null,
        };
      }),
    },
  };
}

function mapBooking(document: Property): BookingConfig | null {
  const booking = document.booking;
  if (booking.mode === "enquiry") {
    return null;
  }

  const hotelId = booking.providerPropertyId?.trim();
  if (!hotelId) {
    throw new Error(`${document.slug}: booking property ID is missing`);
  }

  if (booking.provider === "bookmystay") {
    return { hotelId, provider: "bookmystay" };
  }

  const chainId = booking.providerChainId?.trim();
  if (booking.provider === "synxis" && chainId) {
    return { chainId, hotelId, provider: "synxis" };
  }

  throw new Error(`${document.slug}: booking provider configuration is incomplete`);
}

function mapDetailBlock(
  block: NonNullable<Property["detailBlocks"]>[number],
): PropertyDetailBlock {
  if (block.blockType === "heading") {
    return {
      level: block.level === "3" ? 3 : 4,
      text: block.text,
      type: "heading",
    };
  }

  if (block.blockType === "paragraph") {
    return {
      ...(block.lead ? { lead: block.lead } : {}),
      text: block.text,
      type: "paragraph",
    };
  }

  return {
    items: block.items.map((item) => ({
      ...(item.lead ? { lead: item.lead } : {}),
      text: item.text,
    })),
    ordered: block.ordered ?? false,
    type: "list",
  };
}

export function mapCmsImage(
  value: number | Media,
  label: string,
): PropertyImage {
  const media = requireCmsRelationship(value, label);
  const url = media.url?.trim();
  if (!url) {
    throw new Error(`${label} is missing its public URL`);
  }

  return {
    alt: media.decorative ? "" : (media.alt?.trim() ?? ""),
    ...(typeof media.focalX === "number" && typeof media.focalY === "number"
      ? { focalX: media.focalX, focalY: media.focalY }
      : {}),
    url,
  };
}

export function requireCmsRelationship<
  T extends Amenity | City | Faq | Media | Testimonial,
>(
  value: number | T,
  label: string,
): T {
  if (typeof value === "number") {
    throw new Error(`${label} relationship was not populated`);
  }

  return value;
}
