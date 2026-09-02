import Image from "next/image";

import type { HomeContent } from "@/content/home";
import {
  getPropertyCityLabel,
  type PropertyListingsContent,
} from "@/content/property-listings";
import type { PropertySearchContent } from "@/content/property-search";
import {
  addDesignReviewToHref,
  type SiteDesign,
} from "@/design-review";
import { Link, getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";

import { PropertySearchForm } from "../../../_components/PropertySearchForm";
import {
  propertySearchLocationParam,
  propertySearchStayLengthParam,
  propertySearchTypeParam,
  type PropertySearchFilters,
  type PropertySearchListing,
} from "../../../_data/propertySearch";

import "./all-stays-new.css";

type StayType = PropertySearchListing["propertyType"];

function getFilterHref(
  filters: PropertySearchFilters,
  propertyType?: StayType,
) {
  const parameters = new URLSearchParams({ design: "new" });

  if (filters.location) {
    parameters.set(propertySearchLocationParam, filters.location.toLowerCase());
  }
  if (filters.stayLength) {
    parameters.set(propertySearchStayLengthParam, filters.stayLength);
  }
  if (propertyType) {
    parameters.set(propertySearchTypeParam, propertyType);
  }

  return `/blogs/search-listing/?${parameters.toString()}`;
}

function StayTypeLink({
  active,
  children,
  href,
}: {
  active: boolean;
  children: string;
  href: string;
}) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className="all-stays-type-link"
      href={href}
    >
      {children}
    </Link>
  );
}

function AllStaysCard({
  content,
  design,
  eager,
  listing,
  locationLabels,
}: {
  content: PropertySearchContent["redesign"];
  design: SiteDesign;
  eager: boolean;
  listing: PropertySearchListing;
  locationLabels: PropertyListingsContent["cities"];
}) {
  const city = getPropertyCityLabel(locationLabels, listing.city);
  const typeLabel =
    listing.propertyType === "hotel"
      ? content.hotelLabel
      : content.serviceApartmentLabel;

  return (
    <article className="all-stays-card">
      <Link
        aria-label={listing.accessibleName ?? listing.title}
        className="all-stays-card-link group"
        href={addDesignReviewToHref(listing.href, design)}
      >
        <div className="all-stays-card-image">
          <Image
            alt=""
            className="object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 47.999rem) calc(100vw - 40px), 300px"
            src={listing.image}
          />
        </div>
        <div className="all-stays-card-copy">
          <div className="all-stays-card-heading">
            <h2>{listing.title}</h2>
            <span>{typeLabel}</span>
          </div>
          <p className="all-stays-card-location">{city}</p>
          {listing.summary ? (
            <p className="all-stays-card-summary">{listing.summary}</p>
          ) : null}
          <span className="all-stays-card-action">
            {content.viewProperty}
          </span>
        </div>
      </Link>
    </article>
  );
}

export function AllStaysPageNew({
  content,
  design,
  filters,
  listingsContent,
  locale,
  results,
  searchContent,
}: {
  content: PropertySearchContent;
  design: SiteDesign;
  filters: PropertySearchFilters;
  listingsContent: PropertyListingsContent;
  locale: Locale;
  results: readonly PropertySearchListing[];
  searchContent: HomeContent["introduction"]["search"];
}) {
  const redesign = content.redesign;
  const searchPathname = getPathname({
    href: "/blogs/search-listing/",
    locale,
  });
  const locationLabel = filters.location
    ? getPropertyCityLabel(listingsContent.cities, filters.location)
    : undefined;
  const resultCount = new Intl.NumberFormat(locale).format(results.length);

  return (
    <main className="all-stays-design-new" id="main-content">
      <section
        aria-label={redesign.search.ariaLabel}
        className="all-stays-search"
      >
        <PropertySearchForm
          action={searchPathname}
          className="all-stays-search-form"
          content={{
            ...redesign.search,
            stayLengthLabels: searchContent.stayLengthLabels,
          }}
          design={design}
          locationLabels={listingsContent.cities}
          propertyType={filters.propertyType}
          selectedLocation={filters.location}
          selectedStayLength={filters.stayLength}
          showLabels
        />
      </section>

      <nav
        aria-label={redesign.filterAriaLabel}
        className="all-stays-type-nav"
      >
        <ul>
          <li>
            <StayTypeLink
              active={!filters.propertyType}
              href={getFilterHref(filters)}
            >
              {redesign.allStays}
            </StayTypeLink>
          </li>
          <li>
            <StayTypeLink
              active={filters.propertyType === "hotel"}
              href={getFilterHref(filters, "hotel")}
            >
              {redesign.hotels}
            </StayTypeLink>
          </li>
          <li>
            <StayTypeLink
              active={filters.propertyType === "service-apartment"}
              href={getFilterHref(filters, "service-apartment")}
            >
              {redesign.serviceApartments}
            </StayTypeLink>
          </li>
        </ul>
      </nav>

      <section
        aria-labelledby="all-stays-title"
        className="all-stays-results"
      >
        <header className="all-stays-results-heading">
          <h1 id="all-stays-title">{redesign.title}</h1>
          <p>
            {resultCount}
            {redesign.resultCountSuffix}
            {locationLabel ? <span> · {locationLabel}</span> : null}
          </p>
        </header>

        {results.length > 0 ? (
          <div className="all-stays-list">
            {results.map((listing, index) => (
              <AllStaysCard
                content={redesign}
                design={design}
                eager={index < 2}
                key={listing.href}
                listing={listing}
                locationLabels={listingsContent.cities}
              />
            ))}
          </div>
        ) : (
          <div className="all-stays-empty">
            <h2>{content.noResults.title}</h2>
            <p>{content.noResults.description}</p>
            <Link href={getFilterHref({})}>{content.noResults.viewAll}</Link>
          </div>
        )}
      </section>
    </main>
  );
}
