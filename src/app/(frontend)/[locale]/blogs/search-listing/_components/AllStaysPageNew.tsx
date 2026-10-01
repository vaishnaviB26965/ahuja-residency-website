import { MobileStayActions } from "../../../_components/MobileStayActions";
import type { HomeContent } from "@/content/home";
import {
  getPropertyCityLabel,
  type PropertyListingsContent,
} from "@/content/property-listings";
import type { PropertySearchContent } from "@/content/property-search";
import type { SiteDesign } from "@/design-review";
import { Link, getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";

import { PropertySearchForm } from "../../../_components/PropertySearchForm";
import { PropertyListingCardNew } from "../../../_components/PropertyListingCardNew";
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
  if (filters.dates) {
    parameters.set("check-in", filters.dates.checkIn);
    parameters.set("check-out", filters.dates.checkOut);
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

export function AllStaysPageNew({
  content,
  invalidDates,
  design,
  filters,
  heading,
  listingsContent,
  locale,
  results,
  searchContent,
}: {
  content: PropertySearchContent;
  invalidDates: boolean;
  design: SiteDesign;
  filters: PropertySearchFilters;
  heading: string;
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
  const dateLabel = filters.dates
    ? new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).formatRange(
        new Date(filters.dates.checkIn),
        new Date(filters.dates.checkOut),
      )
    : undefined;

  return (
    <main className="all-stays-design-new" id="main-content">
      <section
        aria-label={redesign.search.ariaLabel}
        className="all-stays-search"
        id="stay-filters"
        tabIndex={-1}
      >
        <PropertySearchForm
          action={searchPathname}
          className="all-stays-search-form"
          content={{
            ...searchContent,
            ...redesign.search,
            stayLengthLabels: searchContent.stayLengthLabels,
          }}
          checkIn={filters.dates?.checkIn}
          checkOut={filters.dates?.checkOut}
          design={design}
          locationLabels={listingsContent.cities}
          propertyType={filters.propertyType}
          selectedLocation={filters.location}
          selectedStayLength={filters.stayLength}
          showLabels
        />
      </section>

      {invalidDates ? (
        <div className="all-stays-search-notice">
          <p role="alert">{searchContent.invalidDates}</p>
        </div>
      ) : null}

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
          <h1 id="all-stays-title">{heading}</h1>
          {dateLabel ? <p>{dateLabel}</p> : null}
        </header>

        {results.length > 0 ? (
          <div className="all-stays-list">
            {results.map((listing, index) => (
              <PropertyListingCardNew
                eager={index < 2}
                href={listing.href}
                key={listing.href}
                listing={listing}
                locationLabel={getPropertyCityLabel(
                  listingsContent.cities,
                  listing.city,
                )}
                typeLabel={
                  listing.propertyType === "hotel"
                    ? redesign.hotelLabel
                    : redesign.serviceApartmentLabel
                }
                viewLabel={redesign.viewProperty}
              />
            ))}
          </div>
        ) : (
          <div className="all-stays-empty">
            <h2>{redesign.emptyTitle}</h2>
            <p>{content.noResults.description}</p>
            <Link href={getFilterHref({})}>{redesign.clearFilters}</Link>
          </div>
        )}
      </section>
      <MobileStayActions filters />
    </main>
  );
}
