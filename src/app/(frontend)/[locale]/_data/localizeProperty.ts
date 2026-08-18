import type {
  PropertyDetailBlock,
  PropertyDetailsContent,
} from "@/content/property-details";

import type { PropertyContent } from "./propertyContent";

export function localizeProperty(
  property: PropertyContent,
  content: PropertyDetailsContent,
): PropertyContent {
  if (property.slug !== content.slug) {
    throw new Error(
      `Property content mismatch: expected ${property.slug}, received ${content.slug}`,
    );
  }

  return {
    ...property,
    city: content.city,
    detailBlocks: mergeDetailBlocks(
      property.detailBlocks,
      content.detailBlocks,
      property.slug,
    ),
    faqs: mergeItems(
      property.faqs,
      content.faqs,
      property.slug,
      "faqs",
      (_faq, localizedFaq) => localizedFaq,
    ),
    featureGroups: mergeItems(
      property.featureGroups,
      content.featureGroups,
      property.slug,
      "feature groups",
      (group, localizedGroup, groupIndex) => ({
        ...group,
        items: mergeItems(
          group.items,
          localizedGroup.itemLabels,
          property.slug,
          `feature group ${groupIndex + 1} items`,
          (item, label) => ({ ...item, label }),
        ),
        title: localizedGroup.title,
      }),
    ),
    floorPlans: mergeItems(
      property.floorPlans,
      content.floorPlans,
      property.slug,
      "floor plans",
      (floorPlan, localizedFloorPlan) => ({
        ...floorPlan,
        ...localizedFloorPlan,
      }),
    ),
    heroImages: mergeItems(
      property.heroImages,
      content.heroImageAlts,
      property.slug,
      "hero images",
      (image, alt) => ({ ...image, alt }),
    ),
    name: content.name,
    roomTypes: mergeItems(
      property.roomTypes,
      content.roomTypes,
      property.slug,
      "room types",
      (room, localizedRoom, roomIndex) => ({
        ...room,
        description: localizedRoom.description,
        features: mergeItems(
          room.features,
          localizedRoom.features,
          property.slug,
          `room type ${roomIndex + 1} features`,
          (_feature, localizedFeature) => localizedFeature,
        ),
        images: mergeItems(
          room.images,
          localizedRoom.imageAlts,
          property.slug,
          `room type ${roomIndex + 1} images`,
          (image, alt) => ({ ...image, alt }),
        ),
        name: localizedRoom.name,
      }),
    ),
    seo: {
      ...property.seo,
      ...content.seo,
    },
    summary: content.summary,
    surroundings: mergeItems(
      property.surroundings,
      content.surroundings,
      property.slug,
      "surroundings",
      (group, localizedGroup, groupIndex) => ({
        heading: localizedGroup.heading,
        items: mergeItems(
          group.items,
          localizedGroup.items,
          property.slug,
          `surroundings group ${groupIndex + 1} items`,
          (_item, localizedItem) => localizedItem,
        ),
      }),
    ),
    testimonials: mergeItems(
      property.testimonials,
      content.testimonialQuotes,
      property.slug,
      "testimonials",
      (testimonial, quote) => ({ ...testimonial, quote }),
    ),
  };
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
  sourceBlocks: PropertyDetailBlock[],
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
        assertLeadShape(sourceBlock, localizedBlock, slug, blockIndex);
        return localizedBlock;
      }

      if (sourceBlock.type === "list" && localizedBlock.type === "list") {
        if (sourceBlock.ordered !== localizedBlock.ordered) {
          throw new Error(
            `${slug} detail list ${blockIndex + 1} must preserve its ordering`,
          );
        }

        mergeItems(
          sourceBlock.items,
          localizedBlock.items,
          slug,
          `detail list ${blockIndex + 1} items`,
          (sourceItem, localizedItem, itemIndex) => {
            assertLeadShape(
              sourceItem,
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
  source: { lead?: string },
  localized: { lead?: string },
  slug: string,
  blockIndex: number,
  itemIndex?: number,
) {
  if ((source.lead !== undefined) !== (localized.lead !== undefined)) {
    const item = itemIndex === undefined ? "" : ` item ${itemIndex + 1}`;
    throw new Error(
      `${slug} detail block ${blockIndex + 1}${item} must preserve its lead text shape`,
    );
  }
}
