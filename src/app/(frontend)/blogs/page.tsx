import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ResourceHero } from "../_components/ResourceHero";
import { blogPosts } from "./data";

export const metadata: Metadata = {
  title: "Blogs - Ahuja Residences",
  description:
    "Travel, accommodation, hospitality, and event insights from Ahuja Residences.",
};

export default function BlogsPage() {
  return (
    <main id="main-content">
      <ResourceHero title="Blogs" />
      <section aria-label="Latest articles" className="px-5 py-[60px] sm:px-8 lg:py-[100px]">
        <div className="mx-auto max-w-[1000px] space-y-10">
          {blogPosts.map((post, index) => (
            <article
              className="content-scroll-reveal grid gap-0 md:grid-cols-2"
              key={post.slug}
            >
              <h2 className="sr-only">{post.title}</h2>
              <Link
                aria-label={`Read ${post.title}`}
                className="relative block h-[220px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                href={`/blogs/${post.slug}/`}
              >
                <Image
                  alt=""
                  className="object-cover transition-transform duration-500 hover:scale-[1.02] motion-reduce:transition-none"
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(min-width: 48rem) 44vw, calc(100vw - 40px)"
                  src={post.image}
                />
              </Link>
              <div className="pt-5 md:p-10">
                <p className="text-base leading-[1.7] text-ink">{post.excerpt}</p>
                <Link
                  className="mt-2.5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#16477e] px-5 text-sm uppercase text-white transition-colors hover:bg-[#2e5f8f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:mt-5"
                  href={`/blogs/${post.slug}/`}
                >
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <nav aria-label="Blog pages" className="mx-auto mt-16 flex max-w-[1000px] justify-center gap-2">
          <span aria-current="page" className="flex h-10 min-w-10 items-center justify-center rounded-full bg-brand px-3 text-white">
            1
          </span>
          {[2, 3].map((page) => (
            <Link
              className="flex h-10 min-w-10 items-center justify-center rounded-full border border-rule bg-white px-3 text-brand hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              href={`/blogs/page/${page}/`}
              key={page}
            >
              {page}
            </Link>
          ))}
          <span aria-hidden="true" className="flex h-10 items-center px-1 text-muted">
            …
          </span>
          <Link
            aria-label="Blog page 6"
            className="flex h-10 min-w-10 items-center justify-center rounded-full border border-rule bg-white px-3 text-brand hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            href="/blogs/page/6/"
          >
            6
          </Link>
          <Link
            aria-label="Next blog page"
            className="flex h-10 min-w-10 items-center justify-center rounded-full border border-rule bg-white px-3 text-brand hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            href="/blogs/page/2/"
          >
            →
          </Link>
        </nav>
      </section>
    </main>
  );
}
