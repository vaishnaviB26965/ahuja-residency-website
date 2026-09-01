import Image from "next/image";
import type { HomeContent } from "@/content/home";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getBlogPage } from "../../blogs/data";
import { ActionLabel, ActionLink } from "../Action";
import { SectionHeading } from "../SectionHeading";

export async function HomeBlog({
  content,
  locale,
}: {
  content: HomeContent["blog"];
  locale: Locale;
}) {
  const latestBlogPosts = (await getBlogPage(1, locale)).slice(0, 3);

  return (
    <section
      aria-labelledby="home-blog-title"
      className="bg-page px-5 py-[70px] sm:px-8"
    >
      <div className="content-scroll-reveal mx-auto max-w-[1320px]">
        <SectionHeading
          id="home-blog-title"
          overline={content.overline}
          title={content.title}
        />
        <div
          aria-label={content.ariaLabel}
          className="mt-10 flex snap-x snap-mandatory gap-10 overflow-x-auto lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {latestBlogPosts.map((post) => (
            <article
              className="w-full shrink-0 snap-start border border-rule bg-surface lg:w-auto"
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
                  <h3 className="font-display text-[clamp(1.1875rem,1.8vw,1.375rem)] leading-[1.28] font-normal text-ink capitalize">
                    {post.title}
                  </h3>
                  <p className="mt-4 line-clamp-3 text-[0.90625rem] leading-[1.7] text-ink">
                    {post.excerpt}
                  </p>
                  <ActionLabel className="mt-5">
                    {content.readMore}{" "}
                    <span aria-hidden="true" className="ml-2">→</span>
                  </ActionLabel>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ActionLink href="/blogs/">
            {content.viewMore}
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
