import Image from "next/image";
import type { AboutContent } from "@/content/about";
import type { HomeContent } from "@/content/home";
import { addDesignReviewToHref } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { aboutPromiseImages } from "./AboutPromise";

const unavailableSisterCompanyHref = "http://ahujarentals.com/";

export function AboutStoryNew({
  content,
  hospitalityServices,
  locale,
}: {
  content: AboutContent;
  hospitalityServices: HomeContent["hospitalityServices"];
  locale: Locale;
}) {
  const [opening, growth, family, approach] = content.introduction.paragraphs;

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
        <Image
          alt={content.redesign.historyImageAlt}
          fill
          priority
          sizes="(min-width: 64rem) 67vw, 100vw"
          src="/images/about-new/ahuja-history.webp"
        />
      </figure>

      <section className="about-new-story-section">
        <p className="about-new-overline">{content.redesign.todayLabel}</p>
        <div className="about-new-story-copy">
          <p>{family}</p>
          <p>{approach}</p>
          <Link
            className="about-new-action"
            href={addDesignReviewToHref("/blogs/search-listing/", "new")}
          >
            {content.redesign.exploreAllStays}
          </Link>
        </div>
      </section>

      <dl
        aria-label={content.introduction.statisticsAriaLabel}
        className="about-new-statistics"
      >
        {content.introduction.statistics.map((statistic) => (
          <div key={statistic.label}>
            <dt>{statistic.label}</dt>
            <dd>
              {new Intl.NumberFormat(locale).format(statistic.value)}
              <span>{content.introduction.valueSuffix}</span>
            </dd>
          </div>
        ))}
      </dl>

      <section
        aria-labelledby="about-new-services-title"
        className="about-new-services"
      >
        <div className="about-new-services-intro">
          <div>
            <p className="about-new-overline">
              {hospitalityServices.overline}
            </p>
            <h2 id="about-new-services-title">{hospitalityServices.title}</h2>
          </div>
          <p>{hospitalityServices.description}</p>
        </div>
        <div className="about-new-services-grid">
          {hospitalityServices.items.map((service) => (
            <article key={service.title}>
              <Image
                alt=""
                aria-hidden="true"
                height={40}
                src={service.icon}
                width={40}
              />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {service.href !== unavailableSisterCompanyHref ? (
                <a href={service.href}>{hospitalityServices.viewMore}</a>
              ) : null}
            </article>
          ))}
        </div>
        <Link
          className="about-new-services-all"
          href={addDesignReviewToHref("/hospitality-services/", "new")}
        >
          {hospitalityServices.viewMore}
        </Link>
      </section>

      <section
        aria-labelledby="about-new-offerings-title"
        className="about-new-offerings"
      >
        <h2 id="about-new-offerings-title">{content.offerings.title}</h2>
        <div className="about-new-offerings-grid">
          {content.offerings.items.map((offering, index) => (
            <article key={offering.title}>
              <span aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{offering.title}</h3>
              <p>{offering.description}</p>
              <ul>
                {offering.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="about-new-promise-title"
        className="about-new-promise"
      >
        <h2 id="about-new-promise-title">{content.promise.title}</h2>
        <article className="about-new-promise-row">
          <div className="about-new-promise-image">
            <Image
              alt={content.promise.hotels.imageAlt}
              fill
              sizes="(min-width: 52rem) 50vw, 100vw"
              src={aboutPromiseImages.hotels}
            />
          </div>
          <div className="about-new-promise-copy">
            <h3>{content.promise.hotels.title}</h3>
            {content.promise.hotels.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
        <article className="about-new-promise-row about-new-promise-row-reverse">
          <div className="about-new-promise-image">
            <Image
              alt={content.promise.apartments.imageAlt}
              fill
              sizes="(min-width: 52rem) 50vw, 100vw"
              src={aboutPromiseImages.apartments}
            />
          </div>
          <div className="about-new-promise-copy">
            <h3>{content.promise.apartments.title}</h3>
            <p className="about-new-promise-lead">
              {content.promise.apartments.lead}
            </p>
            {content.promise.apartments.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul>
              {content.promise.apartments.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p>{content.promise.apartments.closing}</p>
            <Link
              className="about-new-action"
              href={addDesignReviewToHref("/service-apartments/", "new")}
            >
              {content.promise.apartments.bookNow}
            </Link>
          </div>
        </article>
      </section>

      <section
        aria-labelledby="about-new-values-title"
        className="about-new-values"
      >
        <h2 id="about-new-values-title">{content.values.title}</h2>
        <div className="about-new-values-grid">
          {content.values.items.map((value) => (
            <article key={value.title}>
              <Image
                alt=""
                aria-hidden="true"
                height={48}
                src={value.icon}
                width={48}
              />
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
