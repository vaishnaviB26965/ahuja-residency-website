import Image from "next/image";

import type { PublicFaqPage } from "@/cms/resource-page-data";
import type { HomeRedesignContent } from "@/content/home-redesign";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";
import type { HomeRedesignMedia } from "../../_data/homeRedesignMedia";

const fiveStars = [0, 1, 2, 3, 4] as const;

function ExpectationIcon({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      className="home-new-expectation-icon"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.15"
      viewBox="0 0 32 32"
    >
      {index === 0 ? (
        <>
          <path d="M4 27h24" />
          <path d="M7 27V11l7-4 7 4v16" />
          <path d="M21 27V15h5v12" />
          <path d="M11 14h2M11 18h2M11 22h2M17 14h1M17 18h1M17 22h1" />
        </>
      ) : index === 1 ? (
        <>
          <circle cx="16" cy="16" r="11" />
          <path d="M16 9.5V16l4.5 3" />
        </>
      ) : index === 2 ? (
        <>
          <path d="M9 5v9a3 3 0 0 0 3 3v10" />
          <path d="M6.5 5v6M11.5 5v6" />
          <path d="M22 27V5c-3 1.5-4.5 4.5-4.5 8s1.5 5 4.5 5" />
        </>
      ) : index === 3 ? (
        <>
          <path d="M4 25v-9h20a4 4 0 0 1 4 4v5" />
          <path d="M4 25h24M4 25v3M28 25v3M4 9v7M7 16v-3h6v3" />
        </>
      ) : index === 4 ? (
        <>
          <path d="M7 21v-8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8" />
          <path d="M7 14a2.5 2.5 0 0 0 0 5h18a2.5 2.5 0 0 0 0-5" />
          <path d="M5 19h22v3H5zM8 22v3M24 22v3" />
        </>
      ) : (
        <>
          <circle cx="16" cy="16" r="6.5" />
          <circle cx="16" cy="5.5" r="2.4" />
          <circle cx="26.5" cy="21" r="2.4" />
          <circle cx="5.5" cy="21" r="2.4" />
        </>
      )}
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg
      aria-hidden="true"
      className="home-new-quote-icon"
      viewBox="0 0 32 24"
    >
      <path d="M0 24V12.6C0 5.9 3.9 1.2 11 0l1.4 3.6C8.6 5 6.6 7.3 6.6 10.3h4.6V24H0zm19.4 0V12.6C19.4 5.9 23.3 1.2 30.4 0L31.8 3.6C28 5 26 7.3 26 10.3h4.6V24H19.4z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 19">
      <path d="M10 0l2.6 6.2 6.7.5-5.1 4.4 1.6 6.5L10 14.1 4.2 17.6l1.6-6.5L.7 6.7l6.7-.5z" />
    </svg>
  );
}

export function HomeNewTrust({
  content,
  faqGroups,
  media,
}: {
  content: HomeRedesignContent;
  faqGroups: PublicFaqPage["faqGroups"];
  media: HomeRedesignMedia;
}) {
  return (
    <>
      <section
        aria-labelledby="home-new-expectations-title"
        className="home-new-expectations"
      >
        <h2 id="home-new-expectations-title">{content.expectations.title}</h2>
        <div>
          {content.expectations.items.map((item, index) => (
            <article key={item.title}>
              <ExpectationIcon index={index} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="home-new-testimonials-title"
        className="home-new-testimonials"
      >
        <div className="home-new-section-introduction">
          <h2 id="home-new-testimonials-title">
            {content.testimonials.title}
          </h2>
          <p>{content.testimonials.description}</p>
        </div>
        <div className="home-new-testimonial-grid">
          {content.testimonials.items.map((testimonial) => (
            <figure key={testimonial.property}>
              <QuoteIcon />
              <div
                aria-label={content.testimonials.ratingLabel}
                className="home-new-testimonial-rating"
                role="img"
              >
                {fiveStars.map((star) => (
                  <StarIcon key={star} />
                ))}
              </div>
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>
                <strong>{testimonial.property}</strong>
                <span>{testimonial.source}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section
        aria-label={content.journeys.ariaLabel}
        className="home-new-journeys"
      >
        {content.journeys.items.map((item, index) => {
          const image = media.journeys[index];

          if (!image) {
            throw new Error(`Missing image for journey ${item.title}`);
          }

          return (
            <Link
              href={addDesignReviewToHref(item.href, "new")}
              key={item.href}
            >
              <Image
                alt={item.imageAlt}
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                fill
                sizes="(min-width: 861px) 46vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
                src={image}
              />
              <span aria-hidden="true" className="home-new-journey-overlay" />
              <span className="home-new-journey-copy">
                <strong>{item.title}</strong>
                <span>{item.description}</span>
                <span>{item.linkLabel}</span>
              </span>
            </Link>
          );
        })}
      </section>

      <section
        aria-labelledby="home-new-faq-title"
        className="home-new-faqs"
      >
        <div className="home-new-faq-heading">
          <h2 id="home-new-faq-title">{content.faqs.title}</h2>
          <Link
            className="home-new-text-link"
            href={addDesignReviewToHref("/faqs/", "new")}
          >
            {content.faqs.viewAll}
          </Link>
        </div>
        <div className="home-new-faq-grid">
          {faqGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              {group.items.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    <span>{faq.question}</span>
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
        <div className="home-new-faq-contact">
          <Link href={addDesignReviewToHref("/contact-us/", "new")}>
            {content.faqs.contactLabel}
          </Link>
          <a href={`tel:${content.faqs.phoneNumber}`}>
            {content.faqs.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
