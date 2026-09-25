import Image from "next/image";

import {
  indexVenues,
  type PublicVenue,
} from "@/cms/venue-data";
import type { AsagaoContent } from "@/content/asagao";
import type { CafeBreezeContent } from "@/content/cafe-breeze";
import type { FoodBeveragesContent } from "@/content/food-beverages";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";

import { ActionLink } from "../../../_components/Action";

import "./restaurants-new.css";

function resolveDiningVenues(
  content: FoodBeveragesContent,
  venues: readonly PublicVenue[],
) {
  const venueIndex = indexVenues(venues);

  return content.restaurants.flatMap((reference) => {
    const venue = venueIndex.get(reference.venueKey);
    return venue
      ? [
          {
            href: reference.link.href,
            label: reference.link.label,
            venue,
          },
        ]
      : [];
  });
}

function TelephoneAction({ href, label }: { href: string; label: string }) {
  return (
    <a
      className="restaurants-new-action restaurants-new-action-outline"
      href={href}
    >
      {label}
    </a>
  );
}

export function RestaurantsPageNew({
  asagaoContent,
  cafeContent,
  content,
  contactEmail,
  venues,
}: {
  asagaoContent: AsagaoContent;
  cafeContent: CafeBreezeContent;
  content: FoodBeveragesContent;
  contactEmail: string;
  venues: readonly PublicVenue[];
}) {
  const diningVenues = resolveDiningVenues(content, venues);
  const cafeVenues = cafeContent.locationPanel.locations.flatMap(
    ({ venueKey }) => {
      const venue = diningVenues.find(({ venue }) => venue.key === venueKey);
      return venue ? [venue] : [];
    },
  );
  const asagaoVenue = diningVenues.find(
    ({ venue }) => venue.key === asagaoContent.hero.venueKey,
  );
  const cafeLead = cafeVenues[0];
  const cafeHours = cafeContent.features.find(
    (feature) => typeof feature.venueKey === "string",
  )?.details[0];

  return (
    <main className="restaurants-design-new" id="main-content">
      <section
        aria-labelledby="restaurants-new-title"
        className="restaurants-new-hero"
      >
        {asagaoVenue ? (
          <Image
            alt={content.redesign.heroAlt}
            className="restaurants-new-hero-image"
            fill
            priority
            sizes="100vw"
            src="/images/redesign-editorial/dining-hero.webp"
          />
        ) : null}
        <div aria-hidden="true" className="restaurants-new-hero-overlay" />
        <div className="restaurants-new-hero-copy">
          <h1 id="restaurants-new-title">{content.hero.title}</h1>
          <div className="restaurants-new-hero-description">
            <p>{content.redesign.description}</p>
          </div>
        </div>
      </section>

      {cafeLead ? (
        <>
          <section
            aria-labelledby="restaurants-new-cafe-title"
            className="restaurants-new-section restaurants-new-feature"
          >
            <div className="restaurants-new-feature-image">
              <Image
                alt={content.redesign.cafeAlt}
                fill
                sizes="(min-width: 861px) 46vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
                src="/images/redesign-editorial/cafe-breeze.webp"
              />
            </div>
            <div className="restaurants-new-feature-copy">
              <div className="restaurants-new-labels">
                <span>{content.redesign.cafeEyebrow}</span>
                <span aria-hidden="true" />
                <span>{content.redesign.cafeLocationsLabel}</span>
              </div>
              <h2 id="restaurants-new-cafe-title">
                {cafeContent.introduction.title}
              </h2>
              <p>{content.redesign.cafeDescription}</p>
              <dl className="restaurants-new-details">
                {cafeHours ? (
                  <div>
                    <dt>{cafeHours.label}</dt>
                    <dd>{cafeHours.value}</dd>
                  </div>
                ) : null}
                {content.redesign.cafeDetails.map((detail) => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
              <TelephoneAction
                href={cafeContent.reservation.href}
                label={content.redesign.bookTable}
              />
            </div>
          </section>

          <section
            aria-labelledby="restaurants-new-cafe-locations-title"
            className="restaurants-new-section restaurants-new-locations"
          >
            <header>
              <h2 id="restaurants-new-cafe-locations-title">
                {content.redesign.locationsTitle}
              </h2>
              <p>{content.redesign.locationsDescription}</p>
            </header>
            <div className="restaurants-new-location-grid">
              {cafeVenues.map((venue, index) => {
                const location = cafeContent.locationPanel.locations.find(
                  ({ venueKey }) => venueKey === venue.venue.key,
                );
                return (
                  <article key={venue.venue.key}>
                    <p className="restaurants-new-location-number">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3>{venue.venue.property.name}</h3>
                    {location ? <p>{location.address}</p> : null}
                    <Link href={addDesignReviewToHref(venue.href, "new")}>
                      {venue.label}
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        </>
      ) : null}

      {asagaoVenue ? (
        <section
          aria-labelledby="restaurants-new-asagao-title"
          className="restaurants-new-feature restaurants-new-feature-muted restaurants-new-section"
        >
          <div className="restaurants-new-feature-copy">
            <h2 id="restaurants-new-asagao-title">
              {content.redesign.asagaoTitle}
            </h2>
            <p>{content.redesign.asagaoDescription}</p>
            <dl className="restaurants-new-details">
              {asagaoContent.location.details.map((detail) => (
                <div key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>
            <TelephoneAction
              href={asagaoContent.features.experience.link.href}
              label={content.redesign.bookTable}
            />
          </div>
          <div className="restaurants-new-feature-image">
            <Image
              alt={content.redesign.barAlt}
              fill
              sizes="(min-width: 861px) 46vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
              src="/images/redesign-editorial/asagao-bar.webp"
            />
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="restaurants-new-contact-title"
        className="restaurants-new-contact restaurants-new-section"
      >
        <h2 id="restaurants-new-contact-title">{content.redesign.contactTitle}</h2>
        <div>
          <p>{content.redesign.contactDescription}</p>
          <div className="restaurants-new-contact-actions">
            <ActionLink
              className="restaurants-new-action"
              href={addDesignReviewToHref("/contact-us/", "new")}
            >
              {content.contact.contactLabel}
            </ActionLink>
            <a href={content.contact.href}>
              <span>{content.redesign.callLabel}</span>
              <strong>{content.contact.phone}</strong>
            </a>
            <a className="restaurants-new-contact-email" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
