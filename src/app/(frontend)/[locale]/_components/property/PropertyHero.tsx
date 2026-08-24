"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import type { PropertyImage } from "../../_data/propertyContent";

const slideDurationMilliseconds = 7_000;

export function PropertyHero({
  images,
  priority = true,
  title,
}: {
  images: PropertyImage[];
  priority?: boolean;
  title: string;
}) {
  const t = useTranslations("propertyTemplate");
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const hasSlideshow = images.length > 1;
  const playing = hasSlideshow && !paused && !reduceMotion;

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReduceMotion(motionQuery.matches);

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    return () =>
      motionQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!playing) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % images.length);
    }, slideDurationMilliseconds);

    return () => window.clearInterval(interval);
  }, [images.length, playing]);

  const image = images[activeSlide];
  const imageAlt = image
    ? getHeroImageAlt(
        image.alt,
        t("heroImageAlt", {
          index: activeSlide + 1,
          propertyName: title,
          total: images.length,
        }),
      )
    : "";

  return (
    <section
      aria-label={t("gallery", { propertyName: title })}
      aria-live="off"
      className="bg-brand relative isolate aspect-[4/3] min-h-[325px] w-full max-h-[700px] overflow-hidden"
    >
      {image ? (
        <Image
          alt={imageAlt}
          className="property-hero-image object-cover"
          fill
          key={image.url}
          priority={priority}
          sizes="100vw"
          src={image.url}
        />
      ) : null}
      {hasSlideshow ? (
        <div className="absolute right-5 bottom-5 z-20 flex items-center gap-2 nav:right-10 nav:bottom-8">
          <p
            className="mr-1 rounded-full bg-black/45 px-3 py-2 text-xs tabular-nums text-white"
          >
            <span className="sr-only">{t("imageNumber")} </span>
            {activeSlide + 1} / {images.length}
          </p>
          <SlideButton
            label={t("previousImage")}
            onClick={() =>
              setActiveSlide(
                (current) => (current - 1 + images.length) % images.length,
              )
            }
          >
            <ArrowIcon direction="left" />
          </SlideButton>
          <SlideButton
            label={playing ? t("pauseSlideshow") : t("playSlideshow")}
            onClick={() => {
              if (reduceMotion) {
                setReduceMotion(false);
                setPaused(false);
                return;
              }

              setPaused((current) => !current);
            }}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </SlideButton>
          <SlideButton
            label={t("nextImage")}
            onClick={() =>
              setActiveSlide((current) => (current + 1) % images.length)
            }
          >
            <ArrowIcon direction="right" />
          </SlideButton>
        </div>
      ) : null}
    </section>
  );
}

function getHeroImageAlt(
  sourceAlt: string,
  fallback: string,
) {
  const normalized = sourceAlt.trim();
  const fileLike =
    !normalized ||
    /\.(jpe?g|png|webp|svg)$|^(dsc|img|copy of|copy \(|facad|facade|front|hero|image|thumbnail|\d)[-_\s\d(]/i.test(
      normalized,
    );

  return fileLike ? fallback : normalized;
}

function SlideButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/75 bg-black/35 text-white transition-colors hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

function PauseIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16">
      <path d="M4 3h3v10H4zm5 0h3v10H9z" fill="currentColor" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16">
      <path d="m4 2 9 6-9 6z" fill="currentColor" />
    </svg>
  );
}
