"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export type RelatedNewsPost = {
  author: string;
  date: string;
  image: string;
  slug: string;
  title: string;
};

const postDateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

export function RelatedNewsPosts({ posts }: { posts: readonly RelatedNewsPost[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("article");
    const maxScroll = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 1;
    const atEnd = track.scrollLeft >= maxScroll - 1;
    const distance = card?.offsetWidth ?? track.clientWidth;
    track.scrollBy({
      behavior: "smooth",
      left:
        direction === 1 && atEnd
          ? -maxScroll
          : direction === -1 && atStart
            ? maxScroll
            : direction * distance,
    });
  };

  return (
    <div className="relative mt-10 px-0 nav:px-12">
      <div
        className="flex snap-x snap-mandatory gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        ref={trackRef}
      >
        {posts.map((post) => (
          <article
            className="min-w-full snap-start nav:min-w-[calc((100%_-_2rem)/2)]"
            key={post.slug}
          >
            <Link className="group block" href={`/blogs/${post.slug}/`}>
              <div className="relative aspect-video overflow-hidden bg-rule nav:aspect-[2.3/1]">
                <Image
                  alt=""
                  aria-hidden="true"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
                  fill
                  sizes="(min-width: 60rem) 47vw, calc(100vw - 30px)"
                  src={post.image}
                />
              </div>
              <p className="mt-4 text-sm text-muted">
                <time dateTime={post.date}>{postDateFormatter.format(new Date(post.date))}</time>
                <span aria-hidden="true"> · </span>
                {post.author.toLowerCase()}
              </p>
              <h3 className="font-display mt-2 text-xl leading-tight font-normal text-brand group-hover:underline">
                {post.title}
              </h3>
            </Link>
          </article>
        ))}
      </div>

      <button
        aria-label="Show previous related posts"
        className="absolute top-[38%] left-0 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brand bg-surface text-brand shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand nav:flex"
        onClick={() => scroll(-1)}
        type="button"
      >
        <ArrowIcon direction="previous" />
      </button>
      <button
        aria-label="Show next related posts"
        className="absolute top-[38%] right-0 hidden h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brand bg-surface text-brand shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand nav:flex"
        onClick={() => scroll(1)}
        type="button"
      >
        <ArrowIcon direction="next" />
      </button>
    </div>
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
