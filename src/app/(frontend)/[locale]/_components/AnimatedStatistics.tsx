"use client";

import { useEffect, useRef } from "react";

export type Statistic = {
  label: string;
  value: number;
};

export function AnimatedStatistics({
  numberLocale = "en-US",
  statistics,
  valueSuffix = " plus",
}: {
  numberLocale?: string;
  statistics: readonly Statistic[];
  valueSuffix?: string;
}) {
  const containerRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reducedMotion.matches) {
      return;
    }

    const valueElements = container.querySelectorAll<HTMLElement>(
      "[data-statistic-value]",
    );
    valueElements.forEach((element) => {
      element.textContent = "0+";
    });

    let animationFrame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();
        const startedAt = performance.now();
        let lastRenderedAt = 0;
        const tick = (now: number) => {
          const nextProgress = Math.min((now - startedAt) / 5_000, 1);
          if (now - lastRenderedAt >= 1000 / 30 || nextProgress === 1) {
            valueElements.forEach((element, index) => {
              const statistic = statistics[index];
              if (statistic) {
                element.textContent = `${Math.round(
                  statistic.value * nextProgress,
                ).toLocaleString(numberLocale)}+`;
              }
            });
            lastRenderedAt = now;
          }
          if (nextProgress < 1) {
            animationFrame = window.requestAnimationFrame(tick);
          }
        };

        animationFrame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
    };
  }, [numberLocale, statistics]);

  return (
    <dl
      className="grid gap-5 bg-[#e1e7b4] px-[30px] py-[30px] sm:grid-cols-2 min-[60rem]:mx-[10px] min-[60rem]:grid-cols-3 min-[60rem]:px-[60px] min-[60rem]:py-[40px]"
      ref={containerRef}
    >
      {statistics.map((statistic) => {
        const value = statistic.value.toLocaleString(numberLocale);

        return (
          <div className="flex flex-col text-center" key={statistic.label}>
            <dt className="order-2 mt-[7px] text-[0.6875rem] leading-[1.3] font-semibold tracking-[0.16em] uppercase min-[60rem]:mt-0">
              {statistic.label}
            </dt>
            <dd className="font-display order-1 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-none font-light text-[#0d324d] tabular-nums">
              <span aria-hidden="true" data-statistic-value>
                {value}+
              </span>
              <span className="sr-only">
                {statistic.value.toLocaleString(numberLocale)}{valueSuffix}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
