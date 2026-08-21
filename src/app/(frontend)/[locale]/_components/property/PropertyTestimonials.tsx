"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

type Testimonial = {
  author: string;
  quote: string;
  rating: number | null;
};

export function PropertyTestimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const t = useTranslations("propertyTemplate");
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = testimonials[activeIndex];

  if (!testimonial) {
    return null;
  }

  const rating =
    testimonial.rating === null
      ? null
      : Math.max(0, Math.min(5, Math.round(testimonial.rating)));

  return (
    <section
      aria-labelledby="property-testimonials-title"
      className="content-scroll-reveal border-rule border-b py-12 [contain-intrinsic-block-size:auto_480px] [content-visibility:auto]"
      id="property-testimonials"
    >
      <h2
        className="font-display text-[#043955] text-[30px] leading-9 font-normal capitalize"
        id="property-testimonials-title"
      >
        {t("testimonials")}
      </h2>
      <figure
        aria-live="polite"
        className="border-rule bg-surface mt-8 border px-6 py-8 text-center sm:px-10"
      >
        <blockquote className="text-muted mx-auto max-w-3xl text-base leading-7">
          “{testimonial.quote}”
        </blockquote>
        {rating === null ? null : (
          <div
            aria-label={t("rating", { rating })}
            className="mt-5 flex justify-center gap-1 text-xl text-[#f5a623]"
            role="img"
          >
            {Array.from({ length: rating }, (_, index) => (
              <span aria-hidden="true" key={index}>
                ★
              </span>
            ))}
          </div>
        )}
        {testimonial.author ? (
          <figcaption className="text-brand mt-4 text-sm font-semibold">
            {testimonial.author}
          </figcaption>
        ) : null}
      </figure>
      {testimonials.length > 1 ? (
        <div className="mt-5 flex items-center justify-center gap-4">
          <TestimonialButton
            label={t("previousTestimonial")}
            onClick={() =>
              setActiveIndex((current) =>
                current === 0 ? testimonials.length - 1 : current - 1,
              )
            }
          >
            ‹
          </TestimonialButton>
          <p className="text-muted min-w-14 text-center text-sm tabular-nums">
            {activeIndex + 1} / {testimonials.length}
          </p>
          <TestimonialButton
            label={t("nextTestimonial")}
            onClick={() =>
              setActiveIndex((current) => (current + 1) % testimonials.length)
            }
          >
            ›
          </TestimonialButton>
        </div>
      ) : null}
    </section>
  );
}

function TestimonialButton({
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
      className="border-brand text-brand flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border text-2xl leading-none transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      onClick={onClick}
      type="button"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  );
}
