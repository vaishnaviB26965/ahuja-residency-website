import type {
  PropertyDetailBlock,
  PropertyDetailsContent,
} from "@/content/property-details";

import type {
  PropertyContent,
  PropertyDetailBlockShape,
  PropertyFacts,
} from "./propertyContent";

export function localizeProperty(
  property: PropertyFacts,
  content: PropertyDetailsContent,
): PropertyContent {
  if (property.slug !== content.slug) {
    throw new Error(
      `Property content mismatch: expected ${property.slug}, received ${content.slug}`,
    );
  }

  return {
    actionMode: property.actionMode,
    city: content.city,
    detailBlocks: mergeDetailBlocks(
      property.contentShape.detailBlocks,
      content.detailBlocks,
      property.slug,
    ),
    faqs: assertItemCount(
      content.faqs,
      property.contentShape.faqCount,
      property.slug,
      "faqs",
    ),
    featureGroups: mergeItems(
      property.featureGroupItemIcons,
      content.featureGroups,
      property.slug,
      "feature groups",
      (itemIcons, localizedGroup, groupIndex) => ({
        items: mergeItems(
          itemIcons,
          localizedGroup.itemLabels,
          property.slug,
          `feature group ${groupIndex + 1} items`,
          (icon, label) => ({ icon, label }),
        ),
        title: localizedGroup.title,
      }),
    ),
    floorPlans: mergeItems(
      property.floorPlanImages,
      content.floorPlans,
      property.slug,
      "floor plans",
      (image, localizedFloorPlan) => ({
        ...localizedFloorPlan,
        image,
      }),
    ),
    googleReviewsUrl: property.googleReviewsUrl,
    galleryImages: mergeItems(
      property.galleryImageUrls ?? [],
      content.galleryImageAlts ?? [],
      property.slug,
      "gallery images",
      (url, alt) => ({ alt, url }),
    ),
    heroImages: mergeItems(
      property.heroImageUrls,
      content.heroImageAlts,
      property.slug,
      "hero images",
      (url, alt, index) => {
        const focalPoint = property.heroImageFocalPoints?.[index];
        return {
          alt,
          ...(focalPoint
            ? { focalX: focalPoint.x, focalY: focalPoint.y }
            : {}),
          url,
        };
      },
    ),
    mapEmbedUrl: property.mapEmbedUrl,
    name: content.name,
    propertyType: property.propertyType,
    relatedProperties: property.relatedProperties ?? [],
    roomTypes: mergeItems(
      property.roomTypes,
      content.roomTypes,
      property.slug,
      "room types",
      (room, localizedRoom, roomIndex) => ({
        description: localizedRoom.description,
        features: assertItemCount(
          localizedRoom.features,
          room.featureCount,
          property.slug,
          `room type ${roomIndex + 1} features`,
        ),
        images: mergeItems(
          room.imageUrls,
          localizedRoom.imageAlts,
          property.slug,
          `room type ${roomIndex + 1} images`,
          (url, alt) => ({ alt, url }),
        ),
        name: localizedRoom.name,
      }),
    ),
    seo: {
      ...content.seo,
      image: property.seoImage,
    },
    slug: property.slug,
    sourceName: property.sourceName,
    sourceUrl: property.sourceUrl,
    summary: content.summary,
    surroundings: mergeItems(
      property.contentShape.surroundingsItemCounts,
      content.surroundings,
      property.slug,
      "surroundings",
      (itemCount, localizedGroup, groupIndex) => ({
        heading: localizedGroup.heading,
        items: assertItemCount(
          localizedGroup.items,
          itemCount,
          property.slug,
          `surroundings group ${groupIndex + 1} items`,
        ),
      }),
    ),
    testimonials: mergeItems(
      property.testimonials,
      content.testimonialQuotes,
      property.slug,
      "testimonials",
      (testimonial, quote) => ({
        author: testimonial.author,
        quote,
        rating: testimonial.rating,
      }),
    ),
  };
}

function assertItemCount<Item>(
  items: Item[],
  expectedCount: number,
  slug: string,
  field: string,
) {
  if (items.length !== expectedCount) {
    throw new Error(
      `${slug} ${field} must contain ${expectedCount} localized items, not ${items.length}`,
    );
  }

  return items;
}

function mergeItems<Source, Localized, Result>(
  sourceItems: Source[],
  localizedItems: Localized[],
  slug: string,
  field: string,
  merge: (source: Source, localized: Localized, index: number) => Result,
) {
  if (sourceItems.length !== localizedItems.length) {
    throw new Error(
      `${slug} ${field} must contain ${sourceItems.length} localized items, not ${localizedItems.length}`,
    );
  }

  return sourceItems.map((sourceItem, index) =>
    merge(sourceItem, localizedItems[index]!, index),
  );
}

function mergeDetailBlocks(
  sourceBlocks: PropertyDetailBlockShape[],
  localizedBlocks: PropertyDetailBlock[],
  slug: string,
) {
  return mergeItems(
    sourceBlocks,
    localizedBlocks,
    slug,
    "detail blocks",
    (sourceBlock, localizedBlock, blockIndex) => {
      if (sourceBlock.type !== localizedBlock.type) {
        throw new Error(
          `${slug} detail block ${blockIndex + 1} must remain ${sourceBlock.type}`,
        );
      }

      if (sourceBlock.type === "heading" && localizedBlock.type === "heading") {
        if (sourceBlock.level !== localizedBlock.level) {
          throw new Error(
            `${slug} detail heading ${blockIndex + 1} must remain level ${sourceBlock.level}`,
          );
        }
        return localizedBlock;
      }

      if (
        sourceBlock.type === "paragraph" &&
        localizedBlock.type === "paragraph"
      ) {
        assertLeadShape(
          sourceBlock.hasLead,
          localizedBlock,
          slug,
          blockIndex,
        );
        return localizedBlock;
      }

      if (sourceBlock.type === "list" && localizedBlock.type === "list") {
        if (sourceBlock.ordered !== localizedBlock.ordered) {
          throw new Error(
            `${slug} detail list ${blockIndex + 1} must preserve its ordering`,
          );
        }

        mergeItems(
          sourceBlock.itemHasLead,
          localizedBlock.items,
          slug,
          `detail list ${blockIndex + 1} items`,
          (hasLead, localizedItem, itemIndex) => {
            assertLeadShape(
              hasLead,
              localizedItem,
              slug,
              blockIndex,
              itemIndex,
            );
            return localizedItem;
          },
        );
        return localizedBlock;
      }

      throw new Error(`${slug} detail block ${blockIndex + 1} is invalid`);
    },
  );
}

function assertLeadShape(
  expectedLead: boolean,
  localized: { lead?: string },
  slug: string,
  blockIndex: number,
  itemIndex?: number,
) {
  if (expectedLead !== (localized.lead !== undefined)) {
    const item = itemIndex === undefined ? "" : ` item ${itemIndex + 1}`;
    throw new Error(
      `${slug} detail block ${blockIndex + 1}${item} must preserve its lead text shape`,
    );
  }
}
