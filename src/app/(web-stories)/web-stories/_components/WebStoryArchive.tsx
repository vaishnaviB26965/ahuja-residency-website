"use client";

import Image from "next/image";
import { useState } from "react";
import type { PublicWebStoryCard } from "@/cms/web-story-data";
import { addDesignReviewToHref, type SiteDesign } from "@/design-review";

const pageSize = 10;

export function WebStoryArchive({
  design,
  stories,
}: {
  design?: SiteDesign;
  stories: PublicWebStoryCard[];
}) {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const visibleStories = stories.slice(0, visibleCount);

  return (
    <>
      <ul className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleStories.map((story, index) => (
          <li key={story.slug}>
            <a
              className={`group block overflow-hidden bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${design === "new" ? "border border-rule" : "rounded-sm shadow-sm transition-transform hover:-translate-y-1"}`}
              href={
                design
                  ? addDesignReviewToHref(`/web-stories/${story.slug}/`, design)
                  : `/web-stories/${story.slug}/`
              }
            >
              <div className="relative aspect-[9/16] overflow-hidden bg-[#dce2e8]">
                <Image
                  alt=""
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fill
                  loading={index < 4 ? "eager" : "lazy"}
                  sizes="(min-width: 1280px) 290px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  src={story.posterImage}
                />
              </div>
              <h2
                className={`p-5 font-display ${design === "new" ? "text-[clamp(1.1875rem,1.8vw,1.375rem)] leading-[1.28] font-normal text-ink" : "text-2xl leading-tight text-brand"}`}
              >
                {story.title}
              </h2>
            </a>
          </li>
        ))}
      </ul>
      {visibleCount < stories.length ? (
        <div className="mt-12 text-center">
          <button
            className="min-h-12 border border-brand px-8 py-3 text-sm font-semibold tracking-[0.14em] text-brand uppercase hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            onClick={() => setVisibleCount((count) => count + pageSize)}
            type="button"
          >
            Load more
          </button>
        </div>
      ) : null}
    </>
  );
}
