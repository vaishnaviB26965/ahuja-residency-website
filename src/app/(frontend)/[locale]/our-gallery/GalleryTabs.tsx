"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryContent } from "@/content/gallery";

type GalleryCategory = "hotels" | "apartments";

type GalleryCopy = GalleryContent["gallery"];

const categories: GalleryCategory[] = ["hotels", "apartments"];

function formatGalleryLabel(
  template: string,
  category: string,
  number?: number,
) {
  const label = template.replace("{category}", category);

  return number === undefined
    ? label
    : label.replace("{number}", String(number));
}

export function GalleryTabs({
  apartmentImages,
  content,
  hotelImages,
}: {
  apartmentImages: readonly string[];
  content: GalleryCopy;
  hotelImages: readonly string[];
}) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("hotels");
  const [selectedImage, setSelectedImage] = useState<{
    label: string;
    src: string;
  }>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const images =
    activeCategory === "hotels" ? hotelImages : apartmentImages;
  const categoryLabel = content.categories[activeCategory];

  const openImage = (src: string, index: number) => {
    setSelectedImage({
      label: formatGalleryLabel(
        content.imageLabel,
        categoryLabel,
        index + 1,
      ),
      src,
    });
    window.requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  };

  return (
    <>
      <div
        aria-label={content.categoriesLabel}
        className="mx-auto flex max-w-xl flex-col justify-center gap-3 sm:flex-row"
        role="group"
      >
        {categories.map((category) => {
          const selected = activeCategory === category;

          return (
            <button
              aria-controls="gallery-panel"
              aria-pressed={selected}
              className={`h-[49px] w-full cursor-pointer rounded-full px-[35px] text-sm font-semibold uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto ${category === "hotels" ? "sm:min-w-[200px]" : "sm:min-w-[254px]"} ${selected ? "bg-[#173f73] text-white" : "bg-[#e9edbd] text-[#173f73] hover:bg-[#dfe5a7]"}`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {content.categories[category]}
            </button>
          );
        })}
      </div>

      <div
        aria-label={formatGalleryLabel(content.panelLabel, categoryLabel)}
        className="mt-5 grid gap-[15px] sm:grid-cols-2 lg:grid-cols-3"
        id="gallery-panel"
      >
        {images.map((src, index) => (
          <button
            aria-label={formatGalleryLabel(
              content.openImageLabel,
              categoryLabel,
              index + 1,
            )}
            className="group relative h-[220px] cursor-zoom-in overflow-hidden bg-[#e9ece5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:h-[370px] [contain-intrinsic-block-size:auto_370px] [content-visibility:auto]"
            key={src}
            onClick={() => openImage(src, index)}
            type="button"
          >
            <Image
              alt=""
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 46vw, calc(100vw - 40px)"
              src={src}
            />
          </button>
        ))}
      </div>

      <dialog
        aria-label={selectedImage?.label ?? content.genericImageLabel}
        className="m-auto h-[min(86vh,900px)] w-[min(92vw,1200px)] max-w-none overflow-visible border-0 bg-transparent p-0 backdrop:bg-black/80"
        onClose={() => setSelectedImage(undefined)}
        ref={dialogRef}
      >
        {selectedImage ? (
          <div className="relative h-full w-full">
            <Image
              alt={selectedImage.label}
              className="object-contain"
              fill
              sizes="92vw"
              src={selectedImage.src}
            />
            <button
              aria-label={content.closeImageLabel}
              className="absolute -top-10 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-2xl leading-none text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              ×
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
