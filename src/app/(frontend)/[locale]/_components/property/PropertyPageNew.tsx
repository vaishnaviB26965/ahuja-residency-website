import type { RelatedPropertyListing } from "@/cms/property-listing-data";
import Image from "next/image";

import { Link } from "@/i18n/navigation";
import type { BookingConfig } from "../../_data/booking";
import type {
  PropertyContent,
  PropertyImage,
} from "../../_data/propertyContent";
import { PropertyActionCard } from "./PropertyActionCard";
import {
  PropertyDetailContent,
  PropertySupplementaryContent,
} from "./PropertyDetailContent";
import { PropertyGalleryNew } from "./PropertyImageGallery";
import { PropertyRelatedProperties } from "./PropertyRelatedProperties";

type PropertyNewLabels = {
  amenities: string;
  bookingAction: string;
  callReservations: string;
  closingHeading: string;
  breadcrumb: string;
  faqs: string;
  floorPlans: string;
  googleReviews: string;
  googleReviewsLink: string;
  hotel: string;
  location: string;
  onThisPage: string;
  overview: string;
  overviewHeading: string;
  roomTypes: string;
  serviceApartment: string;
  testimonials: string;
};

export function PropertyPageNew({
  booking,
  reservations,
  categoryLabel,
  homeLabel,
  labels,
  property,
  relatedListings,
}: {
  booking: BookingConfig | null;
  reservations: { phone: string; phoneDisplay: string };
  categoryLabel: string;
  homeLabel: string;
  labels: PropertyNewLabels;
  property: PropertyContent;
  relatedListings: readonly RelatedPropertyListing[];
}) {
  const categoryPath =
    property.propertyType === "hotel" ? "/hotels/" : "/service-apartments/";
  const galleryImages = getPropertyGalleryImages(property);
  const closingImage = property.heroImages.at(-1);
  const locationId = property.mapEmbedUrl ? "location-map" : "surroundings";
  const sectionLinks = [
    { href: "#overview", label: labels.overview, visible: true },
    {
      href: "#room-types",
      label: labels.roomTypes,
      visible: property.roomTypes.length > 0,
    },
    {
      href: "#amenities-1",
      label: labels.amenities,
      visible: property.featureGroups.some((group) =>
        group.items.some((item) => item.label.trim()),
      ),
    },
    {
      href: `#${locationId}`,
      label: labels.location,
      visible: Boolean(property.mapEmbedUrl || property.surroundings.length),
    },
    {
      href: "#floor-plans",
      label: labels.floorPlans,
      visible: property.floorPlans.length > 0,
    },
    {
      href: "#property-faqs",
      label: labels.faqs,
      visible: property.faqs.length > 0,
    },
    {
      href: "#property-testimonials",
      label: labels.testimonials,
      visible: property.testimonials.length > 0,
    },
  ].filter(({ visible }) => visible);

  return (
    <main className="property-design-new" id="main-content">
      <nav aria-label={labels.breadcrumb} className="property-new-breadcrumb">
        <Link href="/">{homeLabel}</Link>
        <span aria-hidden="true">/</span>
        <Link href={categoryPath}>{categoryLabel}</Link>
        <span aria-hidden="true">/</span>
        <span>{property.city}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{property.name}</span>
      </nav>

      <div className="property-new-gallery">
        <PropertyGalleryNew images={galleryImages} title={property.name} />
      </div>

      <div className="property-new-main">
        <header className="property-new-heading">
          <p className="property-new-eyebrow">
            {property.propertyType === "hotel"
              ? labels.hotel
              : labels.serviceApartment}
          </p>
          <h1>{property.name}</h1>
          <p className="property-new-city">{property.city}</p>
          <div className="property-new-heading-actions">
            <a className="design-button" href="#property-booking">
              {labels.bookingAction}
            </a>
            <a
              href={`tel:${reservations.phone}`}
              aria-label={labels.callReservations}
            >
              {reservations.phoneDisplay}
            </a>
          </div>
          {property.googleReviewsUrl ? (
            <a
              aria-label={labels.googleReviewsLink}
              className="property-new-review-link"
              href={property.googleReviewsUrl}
              rel="noreferrer"
              target="_blank"
            >
              {labels.googleReviews}
            </a>
          ) : null}
        </header>

        <nav
          aria-label={labels.onThisPage}
          className="property-new-section-nav"
        >
          {sectionLinks.map(({ href, label }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>

        <div
          className="property-new-action"
          id="property-booking"
          tabIndex={-1}
        >
          <PropertyActionCard
            booking={booking}

            propertyName={property.name}
            propertyType={property.propertyType}
          />
        </div>

        <div className="property-new-content">
          <section aria-labelledby="overview-title" id="overview">
            <h2 id="overview-title">{labels.overviewHeading}</h2>
            <p>{property.redesignOverview ?? property.summary}</p>
          </section>
          <PropertyDetailContent property={property} />
          <PropertySupplementaryContent property={property} />
        </div>
      </div>

      {closingImage ? (
        <section
          className="property-new-closing"
          aria-labelledby="property-closing-title"
        >
          <Image alt="" fill sizes="100vw" src={closingImage.url} />
          <div>
            <h2 id="property-closing-title">{labels.closingHeading}</h2>
            <a className="design-button" href="#property-booking">
              {labels.bookingAction}
            </a>
          </div>
        </section>
      ) : null}

      <div className="property-new-related">
        <PropertyRelatedProperties listings={relatedListings} />
      </div>
    </main>
  );
}

function getPropertyGalleryImages(property: PropertyContent): PropertyImage[] {
  const seenUrls = new Set<string>();

  return [...property.heroImages, ...property.galleryImages].filter((image) => {
    if (seenUrls.has(image.url)) return false;
    seenUrls.add(image.url);
    return true;
  });
}
