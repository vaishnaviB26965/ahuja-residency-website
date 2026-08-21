export type CmsOwnedProperty = {
  propertyType: "hotel" | "service-apartment";
  slug: string;
};

// Add a property only after its published CMS record and durable media are verified.
export const cmsOwnedProperties: readonly CmsOwnedProperty[] = [];

export function getCmsOwnedPropertySlugs(
  propertyType: CmsOwnedProperty["propertyType"],
) {
  return cmsOwnedProperties
    .filter((property) => property.propertyType === propertyType)
    .map((property) => property.slug);
}

export function isCmsOwnedProperty(
  slug: string,
  propertyType: CmsOwnedProperty["propertyType"],
) {
  return cmsOwnedProperties.some(
    (property) =>
      property.slug === slug && property.propertyType === propertyType,
  );
}
