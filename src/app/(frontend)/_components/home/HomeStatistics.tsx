"use client";

import { useEffect, useRef, useState } from "react";

const homeStatistics = [
  { label: "Rooms", value: 2_500 },
  { label: "Indian Cities", value: 10 },
  { label: "Years of Expertise", value: 40 },
] as const;

export function HomeStatistics() {
  const containerRef = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reducedMotion.matches) {
      const animationFrame = window.requestAnimationFrame(() => setProgress(1));
      return () => window.cancelAnimationFrame(animationFrame);
    }

    let animationFrame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();
        const startedAt = performance.now();
        const tick = (now: number) => {
          const nextProgress = Math.min((now - startedAt) / 5_000, 1);
          setProgress(nextProgress);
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
  }, []);

  return (
    <dl
      className="mx-0 grid gap-5 bg-[#e1e7b4] px-[30px] py-[30px] min-[60rem]:mx-[10px] min-[60rem]:grid-cols-3 min-[60rem]:px-[60px] min-[60rem]:py-[40px]"
      ref={containerRef}
    >
      {homeStatistics.map((statistic) => {
        const value = Math.round(statistic.value * progress).toLocaleString(
          "en-US",
        );

        return (
          <div className="flex flex-col text-center" key={statistic.label}>
            <dt className="font-display order-2 mt-[7px] text-[14px] leading-[21px] uppercase min-[60rem]:mt-0 min-[60rem]:leading-[35px]">
              {statistic.label}
            </dt>
            <dd className="order-1 text-[40px] leading-none font-medium text-[#0d324d] tabular-nums min-[60rem]:text-[48px]">
              <span aria-hidden="true">{value}+</span>
              <span className="sr-only">
                {statistic.value.toLocaleString("en-US")} plus
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
