import Image from "next/image";

import {
  getVenueDisplayName,
  getVenueImage,
  indexVenues,
  resolveVenueReference,
  type PublicVenue,
} from "@/cms/venue-data";
import type { AsagaoContent } from "@/content/asagao";
import type { CafeBreezeContent } from "@/content/cafe-breeze";
import type { FoodBeveragesContent } from "@/content/food-beverages";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";

import { ActionLink } from "../../../_components/Action";

import "./restaurants-new.css";

type ResolvedDiningVenue = {
  href: string;
  image: ReturnType<typeof getVenueImage>;
  label: string;
  venue: PublicVenue;
};

function resolveDiningVenues(
  content: FoodBeveragesContent,
  venues: readonly PublicVenue[],
) {
  const venueIndex = indexVenues(venues);

  return content.restaurants.flatMap((reference) => {
    const resolved = resolveVenueReference(venueIndex, reference);
    return resolved
      ? [
          {
            href: reference.link.href,
            image: resolved.image,
            label: reference.link.label,
            venue: resolved.venue,
          },
        ]
      : [];
  });
}

function DiningAction({ venue }: { venue: ResolvedDiningVenue }) {
  return (
    <ActionLink
      aria-label={`${venue.label}: ${getVenueDisplayName(venue.venue)}`}
      className="restaurants-new-action restaurants-new-action-outline"
      href={addDesignReviewToHref(venue.href, "new")}
    >
      {venue.label}
    </ActionLink>
  );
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
  venues,
}: {
  asagaoContent: AsagaoContent;
  cafeContent: CafeBreezeContent;
  content: FoodBeveragesContent;
  venues: readonly PublicVenue[];
}) {
  const diningVenues = resolveDiningVenues(content, venues);
  const cafeKeys = new Set(
    cafeContent.locationPanel.locations.map(({ venueKey }) => venueKey),
  );
  const cafeVenues = cafeContent.locationPanel.locations.flatMap(
    ({ venueKey }) => {
      const venue = diningVenues.find(({ venue }) => venue.key === venueKey);
      return venue ? [venue] : [];
    },
  );
  const asagaoVenue = diningVenues.find(
    ({ venue }) => venue.key === asagaoContent.hero.venueKey,
  );
  const otherVenues = diningVenues.filter(
    ({ venue }) =>
      !cafeKeys.has(venue.key) && venue.key !== asagaoContent.hero.venueKey,
  );
  const cafeLead = cafeVenues[0];
  const cafeHours = cafeContent.features.find(
    (feature) => typeof feature.venueKey === "string",
  )?.details[0];
  const asagaoHero = asagaoVenue
    ? getVenueImage(asagaoVenue.venue, asagaoContent.hero.imageKey)
    : undefined;
  const asagaoAtmosphere = asagaoVenue
    ? getVenueImage(asagaoVenue.venue, asagaoContent.location.imageKey)
    : undefined;

  return (
    <main className="restaurants-design-new" id="main-content">
      <section
        aria-labelledby="restaurants-new-title"
        className="restaurants-new-hero"
      >
        {asagaoHero ? (
          <Image
            alt={asagaoHero.alt}
            className="restaurants-new-hero-image"
            fill
            priority
            sizes="100vw"
            src={asagaoHero.url}
          />
        ) : null}
        <div aria-hidden="true" className="restaurants-new-hero-overlay" />
        <div className="restaurants-new-hero-copy">
          <p className="restaurants-new-overline">
            {content.introduction.eyebrow}
          </p>
          <h1 id="restaurants-new-title">{content.hero.title}</h1>
          <div className="restaurants-new-hero-description">
            <p>{content.introduction.description[0]}</p>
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
                alt={cafeLead.image.alt}
                fill
                sizes="(max-width: 53.75rem) calc(100vw - 40px), 50vw"
                src={cafeLead.image.url}
              />
            </div>
            <div className="restaurants-new-feature-copy">
              <div className="restaurants-new-labels">
                <span>{cafeContent.introduction.eyebrow}</span>
                <span aria-hidden="true" />
                <span>{cafeContent.locationsIntroduction.eyebrow}</span>
              </div>
              <h2 id="restaurants-new-cafe-title">
                {cafeContent.introduction.title}
              </h2>
              <p>{cafeContent.introduction.description}</p>
              {cafeHours ? (
                <dl className="restaurants-new-details">
                  <div>
                    <dt>{cafeHours.label}</dt>
                    <dd>{cafeHours.value}</dd>
                  </div>
                </dl>
              ) : null}
              <TelephoneAction
                href={cafeContent.reservation.href}
                label={cafeContent.reservation.label}
              />
            </div>
          </section>

          <section
            aria-labelledby="restaurants-new-cafe-locations-title"
            className="restaurants-new-section restaurants-new-locations"
          >
            <header>
              <h2 id="restaurants-new-cafe-locations-title">
                {cafeContent.locationsIntroduction.title}
              </h2>
              <p>{cafeContent.locationsIntroduction.description}</p>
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
                    <h3>{getVenueDisplayName(venue.venue)}</h3>
                    {location ? <p>{location.address}</p> : null}
                    <p>{venue.venue.summary}</p>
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
            <p className="restaurants-new-overline restaurants-new-overline-accent">
              {asagaoContent.introduction.eyebrow}
            </p>
            <h2 id="restaurants-new-asagao-title">
              {asagaoContent.introduction.title}
            </h2>
            <p>{asagaoVenue.venue.summary}</p>
            <p>{asagaoContent.features.experience.description[0]}</p>
            <dl className="restaurants-new-details">
              {asagaoContent.location.details.map((detail) => (
                <div key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
              {asagaoContent.facts.items.map((fact) => (
                <div key={fact.title}>
                  <dt>{fact.title}</dt>
                  <dd>{fact.description}</dd>
                </div>
              ))}
            </dl>
            <TelephoneAction
              href={asagaoContent.features.experience.link.href}
              label={asagaoContent.features.experience.link.label}
            />
          </div>
          {asagaoAtmosphere ? (
            <div className="restaurants-new-feature-image">
              <Image
                alt={asagaoAtmosphere.alt}
                fill
                sizes="(max-width: 53.75rem) calc(100vw - 40px), 50vw"
                src={asagaoAtmosphere.url}
              />
            </div>
          ) : null}
        </section>
      ) : null}

      {otherVenues.length > 0 ? (
        <section
          aria-labelledby="restaurants-new-more-title"
          className="restaurants-new-section restaurants-new-more"
        >
          <header>
            <p className="restaurants-new-overline restaurants-new-overline-accent">
              {content.introduction.eyebrow}
            </p>
            <h2 id="restaurants-new-more-title">
              {content.introduction.title}
            </h2>
            <p>{content.introduction.description[1]}</p>
          </header>
          <div className="restaurants-new-more-grid">
            {otherVenues.map((venue) => (
              <article key={venue.venue.key}>
                <div className="restaurants-new-more-image">
                  <Image
                    alt={venue.image.alt}
                    fill
                    sizes="(max-width: 47.999rem) calc(100vw - 40px), 50vw"
                    src={venue.image.url}
                  />
                </div>
                <div>
                  <h3>{getVenueDisplayName(venue.venue)}</h3>
                  <p>{venue.venue.summary}</p>
                  <DiningAction venue={venue} />
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section
        aria-labelledby="restaurants-new-contact-title"
        className="restaurants-new-contact restaurants-new-section"
      >
        <h2 id="restaurants-new-contact-title">{content.contact.title}</h2>
        <div>
          <p>{content.contact.copy}</p>
          <div className="restaurants-new-contact-actions">
            <ActionLink
              className="restaurants-new-action"
              href={addDesignReviewToHref("/contact-us/", "new")}
            >
              {content.contact.contactLabel}
            </ActionLink>
            <a href={content.contact.href}>
              <span>{content.contact.expertLabel}</span>
              <strong>{content.contact.phone}</strong>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
