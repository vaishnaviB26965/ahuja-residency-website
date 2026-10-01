"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PublicImage } from "@/cms/media-data";
import type { GalleryContent } from "@/content/gallery";
import type { SiteDesign } from "@/design-review";
import "./gallery-lightbox.css";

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
  design,
  hotelImages,
}: {
  apartmentImages: readonly PublicImage[];
  content: GalleryCopy;
  design?: SiteDesign;
  hotelImages: readonly PublicImage[];
}) {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("hotels");
  const [selectedIndex, setSelectedIndex] = useState<number>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const images =
    activeCategory === "hotels" ? hotelImages : apartmentImages;
  const categoryLabel = content.categories[activeCategory];
  const selectedImage =
    selectedIndex === undefined ? undefined : images[selectedIndex];
  const usesNewDesign = design === "new";

  const openImage = (index: number) => {
    setSelectedIndex(index);
    window.requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  };

  const selectOffset = (offset: number) => {
    setSelectedIndex((current) => {
      if (current === undefined) return current;
      return (current + offset + images.length) % images.length;
    });
  };

  const imageCount = selectedIndex === undefined
    ? ""
    : content.imageCountLabel
        .replace("{number}", String(selectedIndex + 1))
        .replace("{total}", String(images.length));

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
              className={`h-[49px] w-full cursor-pointer px-[35px] text-sm font-semibold tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto ${usesNewDesign ? "border border-brand" : "rounded-full"} ${category === "hotels" ? "sm:min-w-[200px]" : "sm:min-w-[254px]"} ${selected ? "bg-[#173f73] text-white" : usesNewDesign ? "bg-transparent text-[#173f73] hover:bg-[#e9e8e4]" : "bg-[#e9edbd] text-[#173f73] hover:bg-[#dfe5a7]"}`}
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
        {images.map((image, index) => (
          <button
            aria-label={formatGalleryLabel(
              content.openImageLabel,
              categoryLabel,
              index + 1,
            )}
            className={`group relative cursor-zoom-in overflow-hidden bg-[#e9ece5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [content-visibility:auto] ${usesNewDesign ? "aspect-[3/2] [contain-intrinsic-block-size:auto_280px]" : "h-[220px] lg:h-[370px] [contain-intrinsic-block-size:auto_370px]"}`}
            key={image.url}
            onClick={() => openImage(index)}
            type="button"
          >
            <Image
              alt=""
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 46vw, calc(100vw - 40px)"
              src={image.url}
            />
          </button>
        ))}
      </div>

      <dialog
        aria-label={selectedImage?.alt || content.genericImageLabel}
        className={`m-auto h-[min(86vh,900px)] w-[min(92vw,1200px)] max-w-none overflow-visible border-0 bg-transparent p-0 backdrop:bg-black/80 ${usesNewDesign ? "gallery-lightbox-new" : ""}`}
        onClose={() => setSelectedIndex(undefined)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            selectOffset(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            selectOffset(1);
          }
        }}
        ref={dialogRef}
      >
        {selectedImage ? (
          <div className="relative h-full w-full">
            <Image
              alt={selectedImage.alt}
              className="object-contain"
              fill
              sizes="92vw"
              src={selectedImage.url}
            />
            <button
              aria-label={content.previousImageLabel}
              className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-3xl text-brand shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-4"
              onClick={() => selectOffset(-1)}
              type="button"
            >
              {usesNewDesign ? <GalleryControlIcon type="previous" /> : "‹"}
            </button>
            <button
              aria-label={content.nextImageLabel}
              className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-3xl text-brand shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4"
              onClick={() => selectOffset(1)}
              type="button"
            >
              {usesNewDesign ? <GalleryControlIcon type="next" /> : "›"}
            </button>
            <p className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-sm text-white sm:bottom-4">
              {imageCount}
            </p>
            <button
              aria-label={content.closeImageLabel}
              className="gallery-lightbox-close absolute -top-10 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-2xl leading-none text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              {usesNewDesign ? <GalleryControlIcon type="close" /> : "×"}
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

function GalleryControlIcon({ type }: { type: "previous" | "next" | "close" }) {
  return (
    <svg
      aria-hidden="true"
      className={type === "previous" ? "rotate-180" : undefined}
      fill="none"
      height="20"
      viewBox="0 0 16 16"
      width="20"
    >
      <path
        d={type === "close" ? "m4 4 8 8m0-8-8 8" : "m5 2 6 6-6 6"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}
