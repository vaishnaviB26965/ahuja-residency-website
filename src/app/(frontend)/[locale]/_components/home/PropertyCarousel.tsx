"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useEffect, useState } from "react";

export type PropertyCard = {
  city: string;
  href: string;
  image: string;
  title: string;
};

type PropertyCarouselProps = {
  cards: readonly PropertyCard[];
  description: string;
  id: string;
  nextLabel: string;
  overline: string;
  pauseLabel: string;
  playLabel: string;
  previousLabel: string;
  roleDescription: string;
  title: string;
  viewMoreLabel: string;
};

const advanceInterval = 8_000;

export function PropertyCarousel({
  cards,
  description,
  id,
  nextLabel,
  overline,
  pauseLabel,
  playLabel,
  previousLabel,
  roleDescription,
  title,
  viewMoreLabel,
}: PropertyCarouselProps) {
  const [activeCard, setActiveCard] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const pageCount = Math.ceil(cards.length / cardsPerView);
  const activePage = Math.floor(activeCard / cardsPerView) % pageCount;
  const autoplayEnabled = !userPaused && !reduceMotion;

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 64rem)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreferences = () => {
      setCardsPerView(desktopQuery.matches ? 3 : 1);
      setReduceMotion(motionQuery.matches);
    };

    updatePreferences();
    desktopQuery.addEventListener("change", updatePreferences);
    motionQuery.addEventListener("change", updatePreferences);

    return () => {
      desktopQuery.removeEventListener("change", updatePreferences);
      motionQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  useEffect(() => {
    if (interactionPaused || !autoplayEnabled) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveCard((current) =>
        (current + cardsPerView) % (pageCount * cardsPerView),
      );
    }, advanceInterval);

    return () => window.clearInterval(interval);
  }, [autoplayEnabled, cardsPerView, interactionPaused, pageCount]);

  const changePage = (direction: -1 | 1) => {
    setActiveCard((activePage + direction + pageCount) % pageCount * cardsPerView);
  };

  const togglePlayback = () => {
    if (reduceMotion) {
      setReduceMotion(false);
      setUserPaused(false);
      return;
    }

    setUserPaused((current) => !current);
  };

  const visibleCards = Array.from({ length: cardsPerView }, (_, index) => {
    const cardIndex = (activePage * cardsPerView + index) % cards.length;
    return cards[cardIndex];
  });

  return (
    <section
      aria-labelledby={id}
      aria-roledescription={roleDescription}
      className="bg-page px-5 py-16 sm:px-8 lg:py-[70px]"
      onBlur={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
    >
      <div className="content-scroll-reveal mx-auto max-w-[1320px]">
        <div className="mx-auto max-w-[770px] text-center">
          <p className="property-carousel-overline text-brand text-xs uppercase before:mr-2 before:inline-block before:h-2 before:w-2 before:rounded-full before:bg-[#dce1e3]">
            {overline}
          </p>
          <h2
            className="property-carousel-title font-display text-brand mt-4 text-[1.625rem] leading-[1.22] font-light capitalize sm:text-4xl"
            id={id}
          >
            {title}
          </h2>
          <p className="mt-6 text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-black">{description}</p>
        </div>

        <div className="relative mt-9">
          <div
            aria-atomic="false"
            aria-live="off"
            className="grid grid-cols-1 gap-10 lg:grid-cols-3"
          >
            {visibleCards.map((card) => (
              <article className="overflow-hidden bg-[#ddd69d]" key={card.href}>
                <Link
                  aria-label={`${card.title}: ${viewMoreLabel}`}
                  className="group block"
                  href={card.href}
                >
                  <div className="relative aspect-[1.42/1] overflow-hidden">
                    <Image
                      alt={card.title}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      fill
                      sizes="(min-width: 1024px) 31vw, calc(100vw - 40px)"
                      src={card.image}
                    />
                  </div>
                  <div className="flex min-h-48 flex-col items-center px-5 py-6 text-center">
                    <p className="text-brand text-[0.6875rem] font-semibold tracking-[0.16em] uppercase">{card.city}</p>
                    <h3 className="font-display text-brand mt-2 text-[1.3125rem] leading-[1.2] font-normal">
                      {card.title}
                    </h3>
                    <span className="bg-brand mt-5 inline-flex min-h-12 items-center rounded-full px-10 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase text-white transition-colors group-hover:bg-[#2e5f8f]">
                      {viewMoreLabel}
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {pageCount > 1 ? (
            <div className="mt-6 flex items-center justify-center gap-3 lg:absolute lg:inset-x-0 lg:top-[9.5rem] lg:mt-0 lg:justify-between lg:px-3">
              <button
                aria-label={previousLabel}
                className="bg-surface text-brand flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                onClick={() => changePage(-1)}
                type="button"
              >
                <ArrowIcon direction="previous" />
              </button>
              <button
                aria-label={autoplayEnabled ? pauseLabel : playLabel}
                className="bg-surface text-brand flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current lg:absolute lg:right-16"
                onClick={togglePlayback}
                type="button"
              >
                {autoplayEnabled ? <PauseIcon /> : <PlayIcon />}
              </button>
              <button
                aria-label={nextLabel}
                className="bg-surface text-brand flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                onClick={() => changePage(1)}
                type="button"
              >
                <ArrowIcon direction="next" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ArrowIcon({ direction }: { direction: "next" | "previous" }) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 20 20">
      <path
        d={direction === "next" ? "m7 4 6 6-6 6" : "m13 4-6 6 6 6"}
        fill="none"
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
      <path d="M3 2h3v12H3zm7 0h3v12h-3z" fill="currentColor" />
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
