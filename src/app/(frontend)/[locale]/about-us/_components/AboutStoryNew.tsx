import Image from "next/image";
import type { AboutContent } from "@/content/about";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";

export function AboutStoryNew({
  content,
}: {
  content: AboutContent;
}) {
  const [opening, growth] = content.redesign.beginning;

  return (
    <>
      <section className="about-new-title" id="overview">
        <h1>{content.redesign.storyTitle}</h1>
      </section>

      <section className="about-new-story-section">
        <p className="about-new-overline">{content.redesign.beginningLabel}</p>
        <div className="about-new-story-copy">
          <p className="about-new-lede">{opening}</p>
          <p>{growth}</p>
        </div>
      </section>

      <figure className="about-new-history-image">
        <div className="about-new-history-frame">
          <Image
            alt={content.redesign.historyImageAlt}
            fill
            priority
            sizes="(min-width: 54rem) 60vw, calc(100vw - 40px)"
            src="/images/about-new/ahuja-history.webp"
          />
        </div>
        <figcaption>{content.redesign.historyImageAlt}</figcaption>
      </figure>

      <section className="about-new-story-section">
        <p className="about-new-overline">{content.redesign.todayLabel}</p>
        <div className="about-new-story-copy">
          {content.redesign.today.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Link
            className="about-new-action"
            href={addDesignReviewToHref("/blogs/search-listing/", "new")}
          >
            {content.redesign.exploreAllStays}
          </Link>
        </div>
      </section>

    </>
  );
}
