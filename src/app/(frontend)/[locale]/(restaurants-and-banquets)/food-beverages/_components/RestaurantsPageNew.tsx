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

/** Addresses end with the city ("…, Gurugram" / "…、グルグラム"). */
const addressParts = (address: string) => address.split(/\s*[,、]\s*/);

/** Café Breeze locations as a directory grouped by city, in content order. */
function CafeBreezeDirectory({
  content,
  directionsLabel,
  venues,
}: {
  content: CafeBreezeContent["locationPanel"];
  directionsLabel: string;
  venues: readonly PublicVenue[];
}) {
  const index = indexVenues(venues);
  const cities = new Map<string, { address: string; href: string; name: string; venue: PublicVenue }[]>();

  for (const location of content.locations) {
    const venue = index.get(location.venueKey);
    if (!venue) continue;
    const parts = addressParts(location.address);
    const city = parts.at(-1) ?? "";
    const separator = location.address.includes("、") ? "、" : ", ";
    // The city heading and the name already say what these repeat.
    const name = venue.property.name.replace(new RegExp(`\\s*[–-]\\s*${city}$`, "i"), "");
    const address = parts
      .slice(0, -1)
      .filter((part) => part.toLowerCase() !== name.toLowerCase())
      .join(separator);
    const rows = cities.get(city) ?? [];
    rows.push({ address, href: location.href, name, venue });
    cities.set(city, rows);
  }

  return (
    <div aria-label={content.ariaLabel} className="restaurants-new-directory-cities" role="group">
      {[...cities].map(([city, rows]) => (
        <section aria-labelledby={`cafe-breeze-${city}`} key={city}>
          <h3 id={`cafe-breeze-${city}`}>{city}</h3>
          <ul>
            {rows.map(({ address, href, name, venue }) => (
              <li key={venue.key}>
                <div>
                  <Link href={addDesignReviewToHref(`/hotels/${venue.property.slug}/`, "new")}>
                    {name}
                  </Link>
                  {address ? <p>{address}</p> : null}
                </div>
                <a
                  aria-label={`${directionsLabel}: ${content.linkLabel.replace("{title}", venue.property.name)}`}
                  href={href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {directionsLabel}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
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
  const cafeVenues = venues.filter((venue) => cafeContent.locationPanel.locations.some(({ venueKey }) => venue.key === venueKey));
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

      {cafeLead || asagaoVenue ? (
        <div className="restaurants-new-section restaurants-new-pair">
          {cafeLead ? (
            <section aria-labelledby="restaurants-new-cafe-title">
              <div className="restaurants-new-pair-image">
                <Image
                  alt={content.redesign.cafeAlt}
                  fill
                  sizes="(min-width: 861px) 46vw, calc(100vw - 40px)"
                  src="/images/redesign-editorial/cafe-breeze.webp"
                />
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
                <div>
                  <dt>{content.redesign.locationsLabel}</dt>
                  <dd>{content.redesign.cafeLocationsLabel}</dd>
                </div>
              </dl>
              <div className="restaurants-new-pair-actions">
                <TelephoneAction
                  href={cafeContent.reservation.href}
                  label={content.redesign.bookTable}
                />
                <a href="#cafe-breeze-locations">{content.redesign.cafeLocationsLink}</a>
              </div>
            </section>
          ) : null}

          {asagaoVenue ? (
            <section aria-labelledby="restaurants-new-asagao-title">
              <div className="restaurants-new-pair-image">
                <Image
                  alt={content.redesign.barAlt}
                  fill
                  sizes="(min-width: 861px) 46vw, calc(100vw - 40px)"
                  src="/images/redesign-editorial/asagao-bar.webp"
                />
              </div>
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
              <div className="restaurants-new-pair-actions">
                <TelephoneAction
                  href={asagaoContent.features.experience.link.href}
                  label={content.redesign.bookTable}
                />
                <Link href={addDesignReviewToHref(asagaoVenue.href, "new")}>
                  {content.redesign.asagaoLink}
                </Link>
              </div>
            </section>
          ) : null}
        </div>
      ) : null}

      {cafeLead ? (
        <section
          aria-labelledby="restaurants-new-cafe-locations-title"
          className="restaurants-new-section restaurants-new-directory"
          id="cafe-breeze-locations"
        >
          <header>
            <h2 id="restaurants-new-cafe-locations-title">
              {content.redesign.locationsTitle}
            </h2>
            <p>{content.redesign.locationsDescription}</p>
          </header>
          <CafeBreezeDirectory
            content={cafeContent.locationPanel}
            directionsLabel={content.redesign.directionsLabel}
            venues={cafeVenues}
          />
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
