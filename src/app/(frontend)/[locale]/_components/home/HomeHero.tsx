"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HomeContent } from "@/content/home";

const slideDurationMilliseconds = 9_000;

export function HomeHero({ content }: { content: HomeContent["hero"] }) {
  const { slides } = content;
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [previousSlide, setPreviousSlide] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const playing = !paused && !reduceMotion;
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
      className="bg-brand relative isolate flex min-h-[400px] items-center justify-center overflow-hidden text-center sm:min-h-[650px] nav:min-h-[768px] nav:pt-[110px]"
    >
      {visibleSlides.map((index) => {
        const item = slides[index];

        return (
          <Image
            alt=""
            aria-hidden="true"
            className={`home-hero-image object-cover ${index === activeSlide ? "opacity-100" : "opacity-0"}`}
            fill
            key={item.image}
            priority={index === 0}
            sizes="100vw"
            src={item.image}
          />
        );
      })}
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
      <div
        className="relative z-10 w-[calc(100%-0.5rem)] max-w-[1175px] text-white"
        key={activeSlide}
      >
        <h1
          className="home-hero-title font-display mx-auto w-fit max-w-full font-normal"
          id="home-hero-title"
        >
          {slide.title}
        </h1>
        <p className="home-hero-description font-display mt-[5px] uppercase">
          {slide.description}
        </p>
      </div>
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
    </section>
  );
}
