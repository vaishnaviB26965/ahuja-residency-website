import Image from "next/image";
import type { RestaurantsBanquetContent } from "@/content/restaurants-banquet";
import type { VenueCapacityContent } from "@/content/venue-capacity";
import { addDesignReviewToHref } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { CapacityTable } from "../../_components/CapacityTable";
import "./events-new.css";

export function EventsPageNew({
  capacityContent,
  content,
  locale,
}: {
  capacityContent: VenueCapacityContent;
  content: RestaurantsBanquetContent;
  locale: Locale;
}) {
  return (
    <main className="events-design-new" id="main-content">
      <section
        aria-labelledby="events-new-title"
        className="events-new-introduction"
      >
        <h1 id="events-new-title">{content.redesign.title}</h1>
        <div>
          <div className="events-new-introduction-copy">
            {content.story.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="events-new-actions">
            <a className="events-new-action" href={content.contact.href}>
              {content.redesign.requestProposal}
            </a>
            <a className="events-new-text-action" href="#capacity">
              {content.redesign.seeCapacities}
            </a>
          </div>
        </div>
      </section>

      <section aria-label={content.redesign.title} className="events-new-gallery">
        {content.eventTypes.slice(0, 3).map((eventType, index) => (
          <div className="events-new-gallery-image" key={eventType.title}>
            <Image
              alt={eventType.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 60rem) 33vw, 100vw"
              src={eventType.image}
            />
          </div>
        ))}
      </section>

      <section
        aria-labelledby="events-new-types-title"
        className="events-new-types"
      >
        <h2 id="events-new-types-title">{content.redesign.eventTypesTitle}</h2>
        <div className="events-new-type-grid">
          {content.eventTypes.map((eventType, index) => (
            <article key={eventType.title}>
              <span aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="events-new-overline">{eventType.eyebrow}</p>
              <h3>{eventType.title}</h3>
              <div>
                {eventType.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <Link
                href={addDesignReviewToHref(eventType.link.href, "new")}
              >
                {eventType.link.label}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="events-new-locations-title"
        className="events-new-locations"
      >
        <h2 id="events-new-locations-title">
          {content.primeLocations.title}
        </h2>
        <div className="events-new-location-grid">
          {content.venueLocations.map((location) => (
            <article key={location.title}>
              <div className="events-new-location-image">
                <Image
                  alt={location.alt}
                  fill
                  sizes="(min-width: 60rem) 31vw, (min-width: 40rem) 48vw, 100vw"
                  src={location.image}
                />
              </div>
              <p className="events-new-overline">{location.eyebrow}</p>
              <h3>{location.title}</h3>
              <div className="events-new-location-copy">
                {location.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <Link
                href={addDesignReviewToHref(location.link.href, "new")}
              >
                {location.link.label}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="events-new-testimonials-title"
        className="events-new-testimonials"
      >
        <p className="events-new-overline">{content.testimonials.overline}</p>
        <h2 id="events-new-testimonials-title">
          {content.testimonials.title}
        </h2>
        <div>
          {content.testimonials.items.map((testimonial) => (
            <figure key={testimonial.name}>
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>{testimonial.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CapacityTable
        content={capacityContent}
        locale={locale}
        redesign
      />

      <section
        aria-labelledby="events-new-contact-title"
        className="events-new-contact"
      >
        <h2 id="events-new-contact-title">{content.contact.title}</h2>
        <div>
          <p>{content.contact.copy}</p>
          <div className="events-new-actions">
            <a className="events-new-action" href={content.contact.href}>
              {content.contact.phone}
            </a>
            <Link
              className="events-new-text-action"
              href={addDesignReviewToHref("/contact-us/", "new")}
            >
              {content.contact.contactLabel}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
