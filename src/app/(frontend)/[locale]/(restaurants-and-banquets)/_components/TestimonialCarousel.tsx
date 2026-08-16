"use client";

import { useState } from "react";

export function TestimonialCarousel({
  content,
}: {
  content: {
    items: readonly { name: string; quote: string }[];
    nextLabel: string;
    overline: string;
    previousLabel: string;
    title: string;
  };
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = content.items[activeIndex];

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? content.items.length - 1 : current - 1,
    );
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % content.items.length);
  }

  if (!testimonial) {
    return null;
  }

  return (
    <section
      aria-labelledby="guest-stories-title"
      className="flex h-[1207px] items-center px-5 sm:h-[790px] sm:px-8 nav:h-[612px]"
    >
      <div className="mx-auto w-full max-w-[1340px] rounded-[25px] bg-black/60 px-6 py-10 text-white sm:px-12 nav:min-h-[328px] nav:px-20 nav:py-12">
        <p className="font-display text-center text-sm uppercase text-white/80">
          {content.overline}
        </p>
        <h2
          className="font-display mt-3 text-center text-[1.875rem] leading-none font-normal sm:text-[2.5rem]"
          id="guest-stories-title"
        >
          {content.title}
        </h2>
        <figure aria-live="polite" className="mx-auto mt-8 max-w-4xl text-center">
          <blockquote className="text-base leading-[1.7] text-white/95">
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="font-display mt-6 text-[1.625rem] leading-none">
            {testimonial.name}
          </figcaption>
        </figure>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            aria-label={content.previousLabel}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-2xl leading-none transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={showPrevious}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <p className="min-w-12 text-center text-sm" role="status">
            {activeIndex + 1} / {content.items.length}
          </p>
          <button
            aria-label={content.nextLabel}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 text-2xl leading-none transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={showNext}
            type="button"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </section>
  );
}
