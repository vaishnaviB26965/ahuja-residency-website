import { getNewsSourceLink } from "@/content/news-source-link";
import type { PublicPost } from "@/cms/post-data";
import { addDesignReviewToHref } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export async function PostListingCardNew({
  accessibleLabel,
  categoryLabel,
  eager,
  headingLevel = "h2",
  locale,
  post,
  readLabel,
}: {
  accessibleLabel: string;
  categoryLabel: string;
  eager: boolean;
  headingLevel?: "h2" | "h3";
  locale: Locale;
  post: PublicPost;
  readLabel: string;
}) {
  const Heading = headingLevel;
  const source = post.postType === "news" ? getNewsSourceLink(post.blocks) : undefined;
  const sourceLabel = !source
    ? undefined
    : "label" in source
      ? source.label
      : (await getTranslations({ locale, namespace: "news" }))("readIn", {
          publication: source.publication,
        });
  const href = addDesignReviewToHref(`/blogs/${post.slug}/`, "new");
  const dateLabel = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(post.date));

  return (
    <article className="flex h-full min-w-0 flex-col [overflow-wrap:anywhere]">
      <Link
        aria-label={accessibleLabel}
        className="relative mb-5 block aspect-video overflow-hidden bg-[#e9e8e4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        href={href}
      >
        <Image
          alt=""
          className="object-contain"
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 90rem) 421px, (min-width: 1101px) calc((100vw - 176px) / 3), (min-width: 701px) calc((100vw - 96px) / 2), calc(100vw - 40px)"
          src={post.image}
        />
      </Link>
      <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[length:var(--design-label)] leading-[1.4] text-[var(--design-muted)]">
        <span>{categoryLabel}</span>
        <span aria-hidden="true" className="size-1 bg-[#c9c7c0]" />
        <time dateTime={post.date}>{dateLabel}</time>
      </p>
      <Heading className="mb-3 font-display text-[clamp(1.1875rem,1.8vw,1.375rem)] leading-[1.28] font-normal text-ink">
        <Link
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href={href}
        >
          {post.title}
        </Link>
      </Heading>
      <p className="mb-[1.125rem] flex-1 text-sm leading-[1.7] text-[var(--design-muted)]">
        {post.redesignExcerpt ?? post.excerpt}
      </p>
      <Link
        className="self-start border-b border-brand pb-0.5 text-[0.84375rem] font-semibold text-brand transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        href={href}
      >
        {readLabel}
      </Link>
      {source ? (
        <a
          className="mt-4 inline-flex min-h-11 items-center self-start text-sm font-medium text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          href={source.href}
        >
          {sourceLabel} <span aria-hidden="true" className="ml-2">↗</span>
        </a>
      ) : null}
    </article>
  );
}
