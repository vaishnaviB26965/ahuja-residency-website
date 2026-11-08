"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";

import { ActionLabel } from "../Action";

export type PropertyCard = {
  description?: string;
  category: string;
  city: string;
  href: string;
  image: string;
  title: string;
};

type PropertyCarouselProps = {
  cards: readonly PropertyCard[];
  id: string;
  nextLabel: string;
  previousLabel: string;
  roleDescription: string;
  title: string;
  viewAll: {
    href: string;
    label: string;
  };
  viewMoreLabel: string;
};

export function PropertyCarousel({
  cards,
  id,
  nextLabel,
  previousLabel,
  roleDescription,
  title,
  viewAll,
  viewMoreLabel,
}: PropertyCarouselProps) {
  const [activeCard, setActiveCard] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const pageCount = Math.max(1, Math.ceil(cards.length / cardsPerView));
  const activePage = Math.floor(activeCard / cardsPerView) % pageCount;

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1101px)");
    const tabletQuery = window.matchMedia("(min-width: 861px)");
    const updatePreferences = () => {
      setCardsPerView(desktopQuery.matches ? 3 : tabletQuery.matches ? 2 : 1);
    };

    updatePreferences();
    desktopQuery.addEventListener("change", updatePreferences);
    tabletQuery.addEventListener("change", updatePreferences);

    return () => {
      desktopQuery.removeEventListener("change", updatePreferences);
      tabletQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  const changePage = (direction: -1 | 1) => {
    setActiveCard(
      ((activePage + direction + pageCount) % pageCount) * cardsPerView,
    );
  };

  const visibleCards = Array.from(
    { length: Math.min(cardsPerView, cards.length) },
    (_, index) => {
      const cardIndex = (activePage * cardsPerView + index) % cards.length;
      return cards[cardIndex];
    },
  );
  const controls =
    pageCount > 1 ? (
      <div className="home-carousel-controls mt-6 flex items-center justify-center gap-3 lg:absolute lg:inset-x-0 lg:top-[9.5rem] lg:mt-0 lg:justify-between lg:px-3">
        <button
          aria-label={previousLabel}
          className="home-carousel-control bg-surface text-brand flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          onClick={() => changePage(-1)}
          type="button"
        >
          <ArrowIcon direction="previous" />
        </button>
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
    >
      <div className="home-property-carousel-inner content-scroll-reveal mx-auto max-w-[1320px]">
        <div className="home-property-carousel-heading mx-auto max-w-[770px] text-center">
          <div>
            <h2
              className="property-carousel-title font-display text-brand mt-4 text-[1.625rem] leading-[1.22] font-light capitalize sm:text-4xl"
              id={id}
            >
              {title}
            </h2>
          </div>
          <div className="home-property-carousel-heading-actions">
            <Link className="home-new-text-link" href={viewAll.href}>
              {viewAll.label}
            </Link>
            {controls}
          </div>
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
                      sizes="(min-width: 1101px) 31vw, (min-width: 861px) 46vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
                      src={card.image}
                    />
                  </div>
                  <div className="home-property-card-copy flex min-h-48 flex-col items-center px-5 py-6 text-center">
                    <div className="home-property-card-heading">
                      <h3>{card.title}</h3>
                      <span>{card.category}</span>
                    </div>
                    <p className="home-property-card-city">{card.city}</p>
                    {card.description ? (
                      <p className="home-property-card-description">
                        {card.description}
                      </p>
                    ) : null}
                    <ActionLabel className="mt-5">{viewMoreLabel}</ActionLabel>
                  </div>
                </Link>
              </article>
            ))}
          </div>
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
