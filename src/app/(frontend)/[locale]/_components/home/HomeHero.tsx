"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HomeContent } from "@/content/home";
import type { SiteDesign } from "@/design-review";

const slideDurationMilliseconds = 9_000;

type HomeHeroContent = Omit<HomeContent["hero"], "slides"> & {
  slides: ReadonlyArray<{
    description: string;
    image?: string;
    title: string;
  }>;
};

export function HomeHero({
  content,
  design = "current",
  imageOverride,
  overline,
}: {
  content: HomeHeroContent;
  design?: SiteDesign;
  imageOverride?: string;
  overline?: string;
}) {
  const { slides } = content;
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [previousSlide, setPreviousSlide] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const hasMultipleSlides = slides.length > 1;
  const playing = hasMultipleSlides && !paused && !reduceMotion;
  const slide = slides[activeSlide];
  const usesNewLayout = design === "new";
  const nextSlide = (activeSlide + 1) % slides.length;
  const visibleSlides = [previousSlide, activeSlide, nextSlide].filter(
    (index, position, indexes): index is number =>
      index !== null && indexes.indexOf(index) === position,
  );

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
      setPreviousSlide(activeSlide);
      setActiveSlide(nextSlide);
    }, slideDurationMilliseconds);

    return () => window.clearInterval(interval);
  }, [activeSlide, nextSlide, playing]);

  const togglePlayback = () => {
    if (reduceMotion) {
      setReduceMotion(false);
      setPaused(false);
      return;
    }

    setPaused((current) => !current);
  };

  return (
    <section
      aria-labelledby="home-hero-title"
      aria-live="off"
      className={
        usesNewLayout
          ? "bg-brand relative isolate flex min-h-[clamp(560px,84svh,840px)] items-end overflow-hidden"
          : "bg-brand relative isolate flex min-h-[400px] items-center justify-center overflow-hidden text-center sm:min-h-[650px] nav:min-h-[768px] nav:pt-[110px]"
      }
    >
      {visibleSlides.map((index) => {
        const item = slides[index];
        const image = usesNewLayout ? imageOverride : item.image;

        if (!image) {
          throw new Error("Missing image for the active homepage hero");
        }

        return (
          <Image
            alt=""
            aria-hidden="true"
            className={`home-hero-image object-cover ${index === activeSlide ? "opacity-100" : "opacity-0"}`}
            fill
            key={image}
            priority={index === 0}
            sizes="100vw"
            src={image}
          />
        );
      })}
      <div
        aria-hidden="true"
        className={
          usesNewLayout
            ? "absolute inset-0 bg-[linear-gradient(180deg,rgba(8,17,30,0.55)_0%,rgba(8,17,30,0.2)_30%,rgba(8,17,30,0.55)_62%,rgba(8,17,30,0.86)_100%)]"
            : "absolute inset-0 bg-black/45"
        }
      />
      <div
        className={
          usesNewLayout
            ? "relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)] pb-[120px] text-left text-white sm:pb-[135px] nav:pb-[150px]"
            : "relative z-10 w-[calc(100%-0.5rem)] max-w-[1175px] text-white"
        }
        key={activeSlide}
      >
        {usesNewLayout && overline ? (
          <p className="home-hero-overline">{overline}</p>
        ) : null}
        <h1
          className={`home-hero-title font-display max-w-full font-light ${
            usesNewLayout ? "" : "mx-auto w-fit"
          }`}
          id="home-hero-title"
        >
          {slide.title}
        </h1>
        <p
          className={`home-hero-description mt-4 font-sans ${
            usesNewLayout ? "" : "mx-auto"
          }`}
        >
          {slide.description}
        </p>
      </div>
      {hasMultipleSlides ? (
        <button
          aria-label={
            playing ? content.pauseSlideshow : content.playSlideshow
          }
          className="absolute right-5 bottom-5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-black/25 text-white backdrop-blur-sm transition-colors hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={togglePlayback}
          type="button"
        >
          {playing ? (
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16">
              <path d="M4 3h3v10H4zm5 0h3v10H9z" fill="currentColor" />
            </svg>
          ) : (
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16">
              <path d="m4 2 9 6-9 6z" fill="currentColor" />
            </svg>
          )}
        </button>
      ) : null}
    </section>
  );
}
