import { getContactContent } from "@/content/contact";
import type { RestaurantsBanquetContent } from "@/content/restaurants-banquet";
import type { VenueCapacityContent } from "@/content/venue-capacity";
import Image from "next/image";

import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { CapacityTable } from "../../_components/CapacityTable";
import "./events-new.css";

export async function EventsPageNew({
  capacityContent,
  content,
  locale,
}: {
  capacityContent: VenueCapacityContent;
  content: RestaurantsBanquetContent;
  locale: Locale;
}) {
  const email = (await getContactContent(locale)).hero.email;

  return (
    <main className="events-design-new" id="main-content">
      <section
        aria-labelledby="events-new-title"
        className="events-new-introduction"
      >
        <h1 id="events-new-title">{content.redesign.title}</h1>
        <div>
          <div className="events-new-introduction-copy">
            <p>{content.redesign.description}</p>
          </div>
          <div className="events-new-actions">
            <Link className="events-new-action" href="/banquets/#venue-enquiry">
              {content.redesign.requestProposal}
            </Link>
            <a className="events-new-text-action" href="#capacity">
              {content.redesign.seeCapacities}
            </a>
          </div>
        </div>
      </section>

      <section
        aria-label={content.redesign.title}
        className="events-new-gallery"
      >
        {content.redesign.gallery.map((image, index) => (
          <div className="events-new-gallery-image" key={image.image}>
            <Image
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 53.75rem) 100vw, (max-width: 68.75rem) 50vw, 33vw"
              src={image.image}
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
              <svg
                aria-hidden="true"
                className="events-new-type-icon"
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {index === 0 ? (
                  <>
                    <rect x="4" y="6" width="24" height="15" />
                    <path d="M16 21v5M11 26h10" />
                  </>
                ) : null}
                {index === 1 ? (
                  <>
                    <rect x="5" y="12" width="22" height="9" rx="1.5" />
                    <path d="M9 12V9M23 12V9M9 21v3M23 21v3" />
                    <circle cx="10" cy="7" r="1.8" />
                    <circle cx="16" cy="7" r="1.8" />
                    <circle cx="22" cy="7" r="1.8" />
                  </>
                ) : null}
                {index === 2 ? (
                  <path d="M16 27s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12z" />
                ) : null}
                {index === 3 ? (
                  <path d="M8 7h16l-2 6a6 6 0 0 1-12 0zM16 19v6M11 25h10" />
                ) : null}
              </svg>
              <h3>{content.redesign.eventTitles[index]}</h3>
              <div>
                <p>{content.redesign.eventDescriptions[index]}</p>
              </div>
              <Link href={eventType.link.href}>{eventType.link.label}</Link>
            </article>
          ))}
        </div>
      </section>

      <CapacityTable content={capacityContent} locale={locale} />

      <section
        aria-labelledby="events-new-contact-title"
        className="events-new-contact"
      >
        <h2 id="events-new-contact-title">{content.redesign.contactTitle}</h2>
        <div>
          <p>{content.redesign.contactDescription}</p>
          <div className="events-new-actions">
            <a className="events-new-action" href={content.contact.href}>
              {content.contact.phone}
            </a>
            <Link className="events-new-text-action" href="/contact-us/">
              {content.contact.contactLabel}
            </Link>
            <a className="events-new-text-action" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
