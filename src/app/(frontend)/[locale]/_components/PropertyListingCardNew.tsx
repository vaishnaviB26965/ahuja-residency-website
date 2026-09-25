import Image from "next/image";

import type { PropertyListing } from "@/content/property-listings";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";

import "./property-listing-card-new.css";

export function PropertyListingCardNew({
  eager,
  href,
  listing,
  locationLabel,
  typeLabel,
  viewLabel,
}: {
  eager: boolean;
  href: string;
  listing: PropertyListing;
  locationLabel: string;
  typeLabel: string;
  viewLabel: string;
}) {
  return (
    <article className="property-listing-card-new">
      <Link
        aria-label={listing.accessibleName ?? listing.title}
        className="property-listing-card-new-link group"
        href={addDesignReviewToHref(href, "new")}
      >
        <div className="property-listing-card-new-image">
          <Image
            alt=""
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 31.25rem) calc(100vw - 40px), (max-width: 53.75rem) 92vw, 300px"
            src={listing.redesignListingImage ?? listing.image}
          />
        </div>
        <div className="property-listing-card-new-copy">
          <div className="property-listing-card-new-heading">
            <h2>{listing.title}</h2>
            <span>{typeLabel}</span>
          </div>
          <p className="property-listing-card-new-location">
            {locationLabel}
          </p>
          {(listing.redesignSummary ?? listing.summary) ? (
            <p className="property-listing-card-new-summary">
              {listing.redesignSummary ?? listing.summary}
            </p>
          ) : null}
          <span className="property-listing-card-new-action">
            {viewLabel}
          </span>
        </div>
      </Link>
    </article>
  );
}
