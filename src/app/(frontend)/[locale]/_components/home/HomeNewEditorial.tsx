import Image from "next/image";

import type { HomeRedesignContent } from "@/content/home-redesign";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";
import type { HomeRedesignMedia } from "../../_data/homeRedesignMedia";

import { ActionLink } from "../Action";

export function HomeNewEditorial({
  content,
  media,
  introduction,
}: {
  content: HomeRedesignContent;
  media: HomeRedesignMedia;
  introduction: string;
}) {
  return (
    <>
      <section
        aria-labelledby="home-new-story-title"
        className="home-new-story"
      >
        <div className="content-scroll-reveal home-new-story-inner">
          <h2 id="home-new-story-title">{content.story.title}</h2>
          <p>{introduction}</p>
          <div className="home-new-story-summary">
            <dl>
              {content.story.statistics.map((statistic) => (
                <div key={statistic.label}>
                  <dt>{statistic.label}</dt>
                  <dd>{statistic.value}</dd>
                </div>
              ))}
            </dl>
            <ActionLink href={addDesignReviewToHref("/about-us/", "new")}>
              {content.story.moreAboutUs}
            </ActionLink>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="home-new-featured-title"
        className="home-new-featured"
      >
        <div className="home-new-rule-heading">
          <span aria-hidden="true" />
          <h2 id="home-new-featured-title">{content.story.featuredTitle}</h2>
          <span aria-hidden="true" />
        </div>
        <div className="home-new-press-grid">
          {content.story.press.map((item) => (
            <figure key={item.name}>
              <div className="home-new-press-logo">
                <span>
                  <Image
                    alt={item.name}
                    className="object-contain"
                    fill
                    sizes="190px"
                    src={item.image}
                  />
                </span>
              </div>
              <blockquote>“{item.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="home-new-stay-types-title"
        className="home-new-stay-types"
      >
        <h2 id="home-new-stay-types-title">{content.stayTypes.title}</h2>
        <div className="home-new-stay-grid">
          {content.stayTypes.items.map((item, index) => {
            const image = media.stayTypes[index];

            if (!image) {
              throw new Error(`Missing image for stay type ${item.title}`);
            }

            return (
              <article key={item.href}>
                <Link
                  className="home-new-stay-image"
                  href={addDesignReviewToHref(item.href, "new")}
                >
                  <Image
                    alt={item.imageAlt}
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    fill
                    sizes="(min-width: 861px) 46vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
                    src={image}
                  />
                </Link>
                <div className="home-new-stay-copy">
                  <p className="home-new-eyebrow">{item.eyebrow}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link
                    className="home-new-text-link"
                    href={addDesignReviewToHref(item.href, "new")}
                  >
                    {item.linkLabel}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="home-new-managed-title"
        className="home-new-managed"
      >
        <div className="home-new-managed-image">
          <Image
            alt={content.managedHousing.imageAlt}
            className="object-cover"
            fill
            sizes="(min-width: 861px) 46vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
            src={media.managedHousing}
          />
        </div>
        <div className="home-new-managed-copy">
          <h2 id="home-new-managed-title">{content.managedHousing.title}</h2>
          <p className="home-new-managed-introduction">
            {content.managedHousing.description}
          </p>
          <div>
            {content.managedHousing.items.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <ActionLink
            href={addDesignReviewToHref(content.managedHousing.href, "new")}
          >
            {content.managedHousing.linkLabel}
          </ActionLink>
        </div>
      </section>
    </>
  );
}
