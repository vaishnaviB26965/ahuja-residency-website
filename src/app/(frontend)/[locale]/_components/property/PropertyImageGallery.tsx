"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import type { PropertyImage } from "../../_data/propertyContent";

const fileLikeImageAltPattern =
  /\.(jpe?g|png|webp|svg)$|^(dsc|img|copy of|\d)[-_\s\d]/i;

export function PropertyGallery({
  images,
  title,
}: {
  images: PropertyImage[];
  title: string;
}) {
  return <PropertyImageCollection images={images} layout="carousel" title={title} />;
}

export function PropertyGalleryNew({
  images,
  title,
}: {
  images: PropertyImage[];
  title: string;
}) {
  return <PropertyImageCollection images={images} layout="mosaic" title={title} />;
}

export function PropertyImageGrid({
  fallbackAlts,
  images,
  sizes,
  title,
}: {
  fallbackAlts: string[];
  images: PropertyImage[];
  sizes?: string;
  title: string;
}) {
  return (
    <PropertyImageCollection
      fallbackAlts={fallbackAlts}
      images={images}
      layout="grid"
      sizes={sizes}
      title={title}
    />
  );
}

function PropertyImageCollection({
  fallbackAlts = [],
  images,
  layout,
  sizes,
  title,
}: {
  fallbackAlts?: string[];
  images: PropertyImage[];
  layout: "carousel" | "grid" | "mosaic";
  sizes?: string;
  title: string;
}) {
  const t = useTranslations("propertyTemplate");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>();
  const resolvedImages = images.map((image, index) => ({
    ...image,
    alt: getImageAlt(
      image.alt,
      fallbackAlts[index] ??
        t("contentImageAlt", { index: index + 1, title }),
    ),
  }));
  const visibleIndices =
    layout === "carousel"
      ? [
          activeSlide,
          ...(
            images.length > 1 ? [(activeSlide + 1) % images.length] : []
          ),
        ]
      : layout === "mosaic"
        ? images.slice(0, 3).map((_, index) => index)
        : images.map((_, index) => index);
  const selectedImage =
    selectedImageIndex === undefined
      ? undefined
      : resolvedImages[selectedImageIndex];

  const openImage = (index: number) => {
    setSelectedImageIndex(index);
    window.requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  };

  const changeSelectedImage = (offset: number) => {
    setSelectedImageIndex((current) =>
      current === undefined
        ? current
        : (current + offset + images.length) % images.length,
    );
  };

  return (
    <>
      <section
        aria-label={
          layout === "grid"
            ? t("roomGallery", { roomName: title })
            : t("secondaryGallery", { propertyName: title })
        }
        className={layout === "grid" ? "mt-7" : "relative"}
      >
        <div
          className={
            layout === "carousel"
              ? "grid gap-3 nav:grid-cols-2"
              : layout === "mosaic"
                ? "property-gallery-new-grid"
                : "grid grid-cols-2 gap-3 sm:grid-cols-3"
          }
        >
          {visibleIndices.map((imageIndex, visibleIndex) => {
            const image = resolvedImages[imageIndex];
            if (!image) {
              return null;
            }

            return (
              <button
                aria-label={t("openImage", { description: image.title ?? image.alt })}
                className={`group relative cursor-zoom-in overflow-hidden bg-[#e7e9e5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${layout === "mosaic" ? `property-gallery-new-image property-gallery-new-image-${visibleIndex + 1} ${visibleIndices.length === 2 && visibleIndex === 1 ? "property-gallery-new-image-tall" : ""}` : "aspect-[4/3]"} ${layout === "carousel" && visibleIndex === 1 ? "hidden nav:block" : ""}`}
                key={`${image.url}-${imageIndex}`}
                onClick={() => openImage(imageIndex)}
                type="button"
              >
                <Image
                  alt=""
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                  fill
                  // The mosaic's three tiles are all above the fold; the lead image is the LCP.
                  fetchPriority={layout === "mosaic" && visibleIndex === 0 ? "high" : undefined}
                  loading={
                    layout === "mosaic" ||
                    (layout === "carousel" && visibleIndex === 0)
                      ? "eager"
                      : "lazy"
                  }
                  sizes={sizes ?? (
                    layout === "carousel"
                      ? "(min-width: 960px) 47vw, calc(100vw - 40px)"
                      : layout === "mosaic"
                        ? visibleIndex === 0
                          ? "(min-width: 861px) 62vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
                          : "(min-width: 861px) 31vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
                      : "(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 45vw"
                  )}
                  src={image.url}
                  style={layout === "mosaic" && image.focalX !== undefined && image.focalY !== undefined
                    ? { objectPosition: `${image.focalX}% ${image.focalY}%` }
                    : undefined}
                />
                {image.title ? (
                  <span className="absolute inset-x-0 top-0 bg-black/65 px-3 py-2 text-left text-sm leading-5 break-words text-white">
                    {image.title}
                  </span>
                ) : null}
                {layout === "mosaic" &&
                visibleIndex === visibleIndices.length - 1 ? (
                  <span className="property-gallery-new-count">
                    {t("redesign.allPhotos", { count: images.length })}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {layout === "carousel" && images.length > 1 ? (
          <div className="absolute right-4 bottom-4 z-10 flex items-center gap-2">
            <p className="mr-1 rounded-full bg-black/55 px-3 py-2 text-xs tabular-nums text-white">
              <span className="sr-only">{t("imageNumber")} </span>
              {activeSlide + 1} / {images.length}
            </p>
            <CarouselButton
              label={t("previousImage")}
              onClick={() =>
                setActiveSlide(
                  (current) => (current - 1 + images.length) % images.length,
                )
              }
            >
              <ArrowIcon direction="left" />
            </CarouselButton>
            <CarouselButton
              label={t("nextImage")}
              onClick={() =>
                setActiveSlide((current) => (current + 1) % images.length)
              }
            >
              <ArrowIcon direction="right" />
            </CarouselButton>
          </div>
        ) : null}
      </section>

      <dialog
        aria-label={selectedImage?.title || selectedImage?.alt || t("enlargedImage")}
        className="m-auto h-[min(86vh,900px)] w-[min(92vw,1200px)] max-w-none overflow-visible border-0 bg-transparent p-0 backdrop:bg-black/80"
        onClose={() => setSelectedImageIndex(undefined)}
        onKeyDown={(event) => {
          if (layout !== "mosaic" || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          changeSelectedImage(event.key === "ArrowRight" ? 1 : -1);
        }}
        ref={dialogRef}
      >
        {selectedImage ? (
          <figure className="relative h-full w-full">
            <Image
              alt={selectedImage.alt}
              className="object-contain"
              fill
              sizes="92vw"
              src={selectedImage.url}
            />
            {selectedImage.title ? (
              <figcaption className="absolute inset-x-0 bottom-0 bg-black/75 px-5 py-3 text-center text-sm leading-6 break-words text-white">
                {selectedImage.title}
              </figcaption>
            ) : null}
            {images.length > 1 ? (
              <>
                <CarouselButton
                  className="absolute top-1/2 left-3 -translate-y-1/2"
                  label={t("previousImage")}
                  onClick={() => changeSelectedImage(-1)}
                >
                  <ArrowIcon direction="left" />
                </CarouselButton>
                <CarouselButton
                  className="absolute top-1/2 right-3 -translate-y-1/2"
                  label={t("nextImage")}
                  onClick={() => changeSelectedImage(1)}
                >
                  <ArrowIcon direction="right" />
                </CarouselButton>
              </>
            ) : null}
            <button
              aria-label={t("closeImage")}
              className="absolute -top-10 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-2xl leading-none text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              ×
            </button>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}

function getImageAlt(sourceAlt: string, fallback: string) {
  const normalized = sourceAlt.trim();

  return !normalized || fileLikeImageAltPattern.test(normalized)
    ? fallback
    : normalized;
}

function CarouselButton({
  children,
  className = "",
  label,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/75 bg-black/45 text-white transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "left" ? "h-4 w-4 rotate-180" : "h-4 w-4"}
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="m5 2 6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}
