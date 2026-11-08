"use client";

import type { HomepageContent } from "@/cms/homepage-data";
import Image from "next/image";
import { useEffect, useState } from "react";

const slideDurationMilliseconds = 9_000;

export function HomeHero({ content }: { content: HomepageContent["hero"] }) {
  const { slides } = content;
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [previousSlide, setPreviousSlide] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const hasMultipleSlides = slides.length > 1;
  const playing = hasMultipleSlides && !paused && !reduceMotion;
  const slide = slides[activeSlide];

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
      className="bg-brand relative isolate flex min-h-[clamp(560px,84svh,840px)] items-end overflow-hidden"
    >
      {visibleSlides.map((index) => {
        const item = slides[index];
        const image = item.image;

        if (!image) {
          throw new Error("Missing image for the active homepage hero");
        }

        return (
          <Image
            alt=""
            aria-hidden="true"
            className={`home-hero-image object-cover ${index === activeSlide ? "opacity-100" : "opacity-0"}`}
            fill
            key={`${index}-${image}`}
            priority={index === 0}
            sizes="100vw"
            src={image}
          />
        );
      })}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,17,30,0.55)_0%,rgba(8,17,30,0.2)_30%,rgba(8,17,30,0.55)_62%,rgba(8,17,30,0.86)_100%)]"
      />
      <div
        className="home-hero-new-copy relative z-10 w-full text-left text-white"
        key={activeSlide}
      >
        <h1
          className="home-hero-title font-display max-w-full font-light "
          id="home-hero-title"
        >
          {slide.title}
        </h1>
        <p className="home-hero-description mt-4 font-sans ">
          {slide.description}
        </p>
      </div>
      {hasMultipleSlides ? (
        <button
          aria-label={playing ? content.pauseSlideshow : content.playSlideshow}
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
