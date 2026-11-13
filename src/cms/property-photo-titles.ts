import type { Property } from "../payload-types.ts";

/** Retain the current choice so older saved titles do not block unrelated edits. */
export function getPropertyPhotoTitleFilter(
  property: Partial<Property>,
  currentImage?: number | { id: number } | null,
) {
  const images = [
    ...(property.heroImages ?? []),
    ...(property.galleryImages ?? []),
    ...(property.rooms ?? []).flatMap((room) => room.images ?? []),
    ...(currentImage ? [currentImage] : []),
  ];
  const ids = images.flatMap((image) => {
    if (typeof image === "number") return [image];
    return typeof image?.id === "number" ? [image.id] : [];
  });
  return { id: { in: [...new Set(ids)] } };
}
