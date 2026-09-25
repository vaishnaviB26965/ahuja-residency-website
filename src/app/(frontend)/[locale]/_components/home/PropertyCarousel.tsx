"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useEffect, useState } from "react";
import type { SiteDesign } from "@/design-review";
import { ActionLabel } from "../Action";

export type PropertyCard = {
  description?: string;
  category?: string;
  city: string;
  href: string;
  image: string;
  title: string;
};

type PropertyCarouselProps = {
  design?: SiteDesign;
  autoplay?: boolean;
  cards: readonly PropertyCard[];
  description?: string;
  id: string;
  nextLabel: string;
  overline?: string;
  pauseLabel: string;
  playLabel: string;
  previousLabel: string;
  roleDescription: string;
  title: string;
  viewAll?: {
    href: string;
    label: string;
  };
  viewMoreLabel: string;
};

const advanceInterval = 8_000;

export function PropertyCarousel({
  autoplay = true,
  cards,
  description,
  design = "current",
  id,
  nextLabel,
  overline,
  pauseLabel,
  playLabel,
  previousLabel,
  roleDescription,
  title,
  viewAll,
  viewMoreLabel,
}: PropertyCarouselProps) {
  const [activeCard, setActiveCard] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const pageCount = Math.max(1, Math.ceil(cards.length / cardsPerView));
  const activePage = Math.floor(activeCard / cardsPerView) % pageCount;
  const autoplayEnabled = autoplay && !userPaused && !reduceMotion;

  useEffect(() => {
    const desktopQuery = window.matchMedia(
      design === "new" ? "(min-width: 1101px)" : "(min-width: 64rem)",
    );
    const tabletQuery = window.matchMedia("(min-width: 861px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreferences = () => {
      setCardsPerView(
        desktopQuery.matches ? 3 : design === "new" && tabletQuery.matches ? 2 : 1,
      );
      setReduceMotion(motionQuery.matches);
    };

    updatePreferences();
    desktopQuery.addEventListener("change", updatePreferences);
    tabletQuery.addEventListener("change", updatePreferences);
    motionQuery.addEventListener("change", updatePreferences);

    return () => {
      desktopQuery.removeEventListener("change", updatePreferences);
      tabletQuery.removeEventListener("change", updatePreferences);
      motionQuery.removeEventListener("change", updatePreferences);
    };
  }, [design]);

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

  const visibleCards = Array.from(
    { length: Math.min(cardsPerView, cards.length) },
    (_, index) => {
      const cardIndex = (activePage * cardsPerView + index) % cards.length;
      return cards[cardIndex];
    },
  );
  const controls = pageCount > 1 ? (
    <div className="home-carousel-controls mt-6 flex items-center justify-center gap-3 lg:absolute lg:inset-x-0 lg:top-[9.5rem] lg:mt-0 lg:justify-between lg:px-3">
      <button
        aria-label={previousLabel}
        className="home-carousel-control bg-surface text-brand flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        onClick={() => changePage(-1)}
        type="button"
      >
        <ArrowIcon direction="previous" />
      </button>
      {autoplay ? (
        <button
          aria-label={autoplayEnabled ? pauseLabel : playLabel}
          className="home-carousel-control bg-surface text-brand flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current lg:absolute lg:right-16"
          onClick={togglePlayback}
          type="button"
        >
          {autoplayEnabled ? <PauseIcon /> : <PlayIcon />}
        </button>
      ) : null}
      <button
        aria-label={nextLabel}
        className="home-carousel-control bg-surface text-brand flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        onClick={() => changePage(1)}
        type="button"
      >
        <ArrowIcon direction="next" />
      </button>
    </div>
  ) : null;

  return (
    <section
      aria-labelledby={id}
      aria-roledescription={roleDescription}
      className="home-property-carousel bg-page px-5 py-16 sm:px-8 lg:py-[70px]"
      onBlur={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
    >
      <div className="home-property-carousel-inner content-scroll-reveal mx-auto max-w-[1320px]">
        <div className="home-property-carousel-heading mx-auto max-w-[770px] text-center">
          <div>
            {overline ? (
              <p className="property-carousel-overline text-brand text-xs uppercase before:mr-2 before:inline-block before:h-2 before:w-2 before:rounded-full before:bg-[#dce1e3]">
                {overline}
              </p>
            ) : null}
            <h2
              className="property-carousel-title font-display text-brand mt-4 text-[1.625rem] leading-[1.22] font-light capitalize sm:text-4xl"
              id={id}
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-6 text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-ink">
                {description}
              </p>
            ) : null}
          </div>
          {viewAll ? (
            <div className="home-property-carousel-heading-actions">
              <Link className="home-new-text-link" href={viewAll.href}>
                {viewAll.label}
              </Link>
              {controls}
            </div>
          ) : null}
        </div>

        <div className="relative mt-9">
          <div
            aria-atomic="false"
            aria-live="off"
            className="grid grid-cols-1 gap-10 lg:grid-cols-3"
          >
            {visibleCards.map((card) => (
              <article
                className="home-property-card overflow-hidden border border-rule bg-surface"
                key={card.href}
              >
                <Link
                  aria-label={`${card.title}: ${viewMoreLabel}`}
                  className="group block"
                  href={card.href}
                >
                  <div className="home-property-card-image relative aspect-[1.42/1] overflow-hidden">
                    <Image
                      alt={card.title}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      fill
                      sizes={design === "new"
                        ? "(min-width: 1101px) 31vw, (min-width: 861px) 46vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
                        : "(min-width: 1024px) 31vw, calc(100vw - 40px)"}
                      src={card.image}
                    />
                  </div>
                  <div className="home-property-card-copy flex min-h-48 flex-col items-center px-5 py-6 text-center">
                    {card.category ? (
                      <>
                        <div className="home-property-card-heading">
                          <h3>{card.title}</h3>
                          <span>{card.category}</span>
                        </div>
                        <p className="home-property-card-city">{card.city}</p>
                      </>
                    ) : (
                      <>
                        <p className="text-brand text-[0.6875rem] font-semibold tracking-[0.16em] uppercase">
                          {card.city}
                        </p>
                        <h3 className="font-display mt-2 text-[1.3125rem] leading-[1.2] font-normal text-ink">
                          {card.title}
                        </h3>
                      </>
                    )}
                    {design === "new" && card.description ? (
                      <p className="home-property-card-description">{card.description}</p>
                    ) : null}
                    <ActionLabel className="mt-5">
                      {viewMoreLabel}
                    </ActionLabel>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {viewAll ? null : controls}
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
