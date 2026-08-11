import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { blogPosts } from "../../blogs/data";
import { primaryLinkClassName } from "../linkStyles";
import { SectionHeading } from "../SectionHeading";

const latestBlogPosts = blogPosts.slice(0, 3);

export function HomeBlog() {
  return (
    <section
      aria-labelledby="home-blog-title"
      className="bg-page px-5 py-[70px] sm:px-8"
    >
      <div className="content-scroll-reveal mx-auto max-w-[1320px]">
        <SectionHeading
          id="home-blog-title"
          overline="Latest Blogs"
          title="Explore Our Blog"
        />
        <div
          aria-label="Latest blog posts"
          className="mt-10 flex snap-x snap-mandatory gap-10 overflow-x-auto lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {latestBlogPosts.map((post) => (
            <article
              className="w-full shrink-0 snap-start bg-[#ddd69d] lg:w-auto"
              key={post.slug}
            >
              <Link className="group block" href={`/blogs/${post.slug}/`}>
                <div className="relative aspect-[1.78/1] overflow-hidden">
                  <Image
                    alt={post.title}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fill
                    sizes="(min-width: 1024px) 31vw, calc(100vw - 40px)"
                    src={post.image}
                  />
                </div>
                <div className="flex min-h-72 flex-col items-center px-6 py-6 text-center">
                  <h3 className="font-display text-brand text-[1.375rem] leading-[1.2] font-normal capitalize">
                    {post.title}
                  </h3>
                  <p className="mt-4 line-clamp-3 text-base leading-7 text-black">
                    {post.excerpt}
                  </p>
                  <span className="bg-brand mt-5 inline-flex min-h-12 items-center rounded-full px-7 text-sm uppercase text-white">
                    Read More <span aria-hidden="true" className="ml-2">→</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link className={primaryLinkClassName} href="/blogs/">
            View More
          </Link>
        </div>
      </div>
    </section>
  );
}
