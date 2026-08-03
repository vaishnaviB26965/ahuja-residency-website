import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ResourceHero } from "../../_components/ResourceHero";
import { newsPosts } from "../data";

export const metadata: Metadata = {
  title: "News Archives - Ahuja Residences",
  description: "News and announcements from Ahuja Residences.",
};

export default function NewsPage() {
  return (
    <main id="main-content">
      <ResourceHero
        heightClassName="h-[306px] nav:h-[323px]"
        image="https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-3.6-scaled.webp"
        title="News"
      />
      <section aria-label="Ahuja Residences news" className="px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-20">
          {newsPosts.map((post, index) => (
            <article
              className="content-scroll-reveal overflow-hidden bg-[#b5d5e6] [contain-intrinsic-block-size:auto_610px] [content-visibility:auto]"
              key={post.slug}
            >
              <Link
                aria-label={`Read ${post.title}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand"
                href={`/blogs/${post.slug}/`}
              >
                <div className="relative aspect-video overflow-hidden bg-[#dbe8ef]">
                  <Image
                    alt=""
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(min-width: 64rem) 31vw, (min-width: 40rem) 46vw, calc(100vw - 40px)"
                    src={post.image}
                  />
                </div>
                <div className="mt-[38px] px-[15px] pb-[38px]">
                  <p className="text-sm leading-[1.6] text-muted">
                    By: <strong className="font-medium text-ink">{post.author}</strong>
                    <span aria-hidden="true"> · </span>News
                  </p>
                  <h2 className="font-display mt-3 line-clamp-3 text-[1.875rem] leading-[1.2] font-normal text-[#173f73]">
                    {post.title}
                  </h2>
                  <p className="mt-5 line-clamp-3 text-base leading-[1.7] text-ink">
                    {post.excerpt}
                  </p>
                  <span className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#16477e] px-[15px] text-sm uppercase text-white">
                    Read more <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
