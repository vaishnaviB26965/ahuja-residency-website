import { MobileStayActions } from "../../../_components/MobileStayActions";
import Image from "next/image";

import type { ResolvedVenueGroup } from "../../_components/EventLocationPage";
import type { GurugramDestinationContent } from "@/content/destination-gurugram";
import type { EventLocationsContent } from "@/content/event-locations";
import {
  getPropertyCityLabel,
  type PropertyListingsContent,
} from "@/content/property-listings";
import type { PropertySearchContent } from "@/content/property-search";
import { addDesignReviewToHref } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import {
  propertySearchLocationParam,
  type PropertySearchListing,
} from "@/app/(frontend)/[locale]/_data/propertySearch";

import "./gurugram-destination-new.css";

function PropertyCard({
  content,
  eager,
  listing,
  locationLabels,
}: {
  content: PropertySearchContent["redesign"];
  eager: boolean;
  listing: PropertySearchListing;
  locationLabels: PropertyListingsContent["cities"];
}) {
  const typeLabel =
    listing.propertyType === "hotel"
      ? content.hotelLabel
      : content.serviceApartmentLabel;

  return (
    <article className="gurugram-new-property-card">
      <Link
        aria-label={listing.accessibleName ?? listing.title}
        className="group"
        href={addDesignReviewToHref(listing.href, "new")}
      >
        <div className="gurugram-new-property-image">
          <Image
            alt=""
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 53.75rem) 100vw, (max-width: 68.75rem) 50vw, 33vw"
            src={listing.redesignListingImage ?? listing.redesignHomepageImage ?? listing.image}
          />
        </div>
        <div className="gurugram-new-property-copy">
          <div>
            <h3>{listing.title}</h3>
            <span>{typeLabel}</span>
          </div>
          <p className="gurugram-new-property-location">
            {getPropertyCityLabel(locationLabels, listing.city)}
          </p>
          {(listing.redesignSummary ?? listing.summary) ? (
            <p className="gurugram-new-property-summary">{listing.redesignSummary ?? listing.summary}</p>
          ) : null}
          <span className="gurugram-new-property-action">
            {content.viewProperty}
          </span>
        </div>
      </Link>
    </article>
  );
}

function EventGroup({
  exploreLabel,
  group,
}: {
  exploreLabel: string;
  group: ResolvedVenueGroup;
}) {
  const cards = [group.featuredCard, ...group.supportingCards];

  return (
    <article className="gurugram-new-event-group">
      <div className="gurugram-new-event-image">
        <Image
          alt=""
          className="object-cover"
          fill
          sizes="(max-width: 35rem) 100vw, (max-width: 68.75rem) 35vw, 18vw"
          src={group.featuredCard.image}
        />
      </div>
      <div>
        {group.title ? <h3>{group.title}</h3> : null}
        <ul>
          {cards.map((card, index) => (
            <li key={`${card.title}-${index}`}>{card.title}</li>
          ))}
        </ul>
        <Link href={addDesignReviewToHref(group.href, "new")}>
          {exploreLabel}
        </Link>
      </div>
    </article>
  );
}

export function GurugramDestinationPageNew({
  content,
  eventGroups,
  events,
  heroImage,
  listings,
  listingsContent,
  locale,
  searchContent,
}: {
  content: GurugramDestinationContent;
  eventGroups: readonly ResolvedVenueGroup[];
  events: EventLocationsContent;
  heroImage?: string;
  listings: readonly PropertySearchListing[];
  listingsContent: PropertyListingsContent;
  locale: Locale;
  searchContent: PropertySearchContent;
}) {
  const location = events.locations.gurugram;
  const resultCount = new Intl.NumberFormat(locale).format(listings.length);
  const staysParameters = new URLSearchParams({
    design: "new",
    [propertySearchLocationParam]: "gurugram",
  });
  const staysHref = `/blogs/search-listing/?${staysParameters.toString()}`;

  return (
    <main className="gurugram-design-new" id="main-content">
      <section className="gurugram-new-hero">
        {heroImage ? (
          <Image
            alt=""
            className="object-cover"
            fill
            priority
            sizes="100vw"
            src={heroImage}
          />
        ) : null}
        <div aria-hidden="true" />
        <div>
          <nav aria-label={content.breadcrumbAriaLabel}>
            <Link href={addDesignReviewToHref("/", "new")}>
              {content.breadcrumbHome}
            </Link>
            <span aria-hidden="true">/</span>
            <span>{content.breadcrumbSection}</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{content.title}</span>
          </nav>
          <h1>{content.title}</h1>
        </div>
      </section>

      <section className="gurugram-new-introduction">
        <p>{content.introduction}</p>
        <p>
          <strong>{resultCount}</strong>
          {searchContent.redesign.resultCountSuffix}
        </p>
      </section>

      <section
        aria-labelledby="gurugram-properties-title"
        className="gurugram-new-properties"
      >
        <header>
          <h2 id="gurugram-properties-title">{content.propertiesTitle.replace("{count}", resultCount)}</h2>
          <Link href={staysHref}>{content.viewAllStays}</Link>
        </header>
        {listings.length > 0 ? (
          <div className="gurugram-new-property-grid">
            {listings.map((listing, index) => (
              <PropertyCard
                content={searchContent.redesign}
                eager={index < 2}
                key={listing.href}
                listing={listing}
                locationLabels={listingsContent.cities}
              />
            ))}
          </div>
        ) : (
          <div className="gurugram-new-empty">
            <h3>{searchContent.noResults.title}</h3>
            <p>{searchContent.noResults.description}</p>
          </div>
        )}
      </section>

      <section
        aria-labelledby="gurugram-events-title"
        className="gurugram-new-events"
      >
        <p>{content.eventsLabel}</p>
        <div className="gurugram-new-events-heading">
          <div>
            <span>{location.eyebrow}</span>
            <h2 id="gurugram-events-title">{location.title}</h2>
          </div>
          <p>{location.description}</p>
        </div>
        <div className="gurugram-new-event-grid">
          {eventGroups.map((group) => (
            <EventGroup
              exploreLabel={events.exploreLabel}
              group={group}
              key={group.title ?? group.href}
            />
          ))}
        </div>
        <div className="gurugram-new-event-contact">
          <div>
            <span>{events.contact.overline}</span>
            <h3>{events.contact.title}</h3>
          </div>
          <div>
            <p>{events.contact.copy}</p>
            <div>
              <Link href={addDesignReviewToHref("/contact-us/", "new")}>
                {events.contact.contactLabel}
              </Link>
              <a href={events.contact.href}>
                <span>{events.contact.expertLabel}</span>
                <strong>{events.contact.phone}</strong>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-label={content.ctaTitle} className="gurugram-new-cta">
        <h2>{content.ctaTitle}</h2>
        <div>
          <Link href={staysHref}>{content.ctaPrimary}</Link>
          <Link href={addDesignReviewToHref("/managed-housing/", "new")}>
            {content.ctaSecondary}
          </Link>
        </div>
      </section>
      <MobileStayActions bookingHref={staysHref} />
    </main>
  );
}
