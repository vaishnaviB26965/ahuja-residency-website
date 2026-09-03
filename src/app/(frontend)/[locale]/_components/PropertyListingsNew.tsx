import {
  getPropertyCityLabel,
  type PropertyCityLabels,
  type PropertyListing,
} from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import { getTranslations } from "next-intl/server";

import { PropertyCityFilter } from "./PropertyCityFilter";
import { PropertyListingCardNew } from "./PropertyListingCardNew";

import "./property-listings-new.css";

export async function PropertyListingsNew({
  activeCity,
  activeCityLabel,
  cities,
  cityPrompt,
  emptyDescription,
  emptyTitle,
  filterPlaceholder,
  hrefBase,
  listings,
  locationLabels,
  locale,
  resultCountSuffix,
  title,
  typeLabel,
  viewLabel,
}: {
  activeCity?: string;
  activeCityLabel?: string;
  cities: readonly { label: string; value: string }[];
  cityPrompt: string;
  emptyDescription: string;
  emptyTitle: string;
  filterPlaceholder: string;
  hrefBase: string;
  listings: readonly PropertyListing[];
  locationLabels: PropertyCityLabels;
  locale: Locale;
  resultCountSuffix: string;
  title: string;
  typeLabel: string;
  viewLabel: string;
}) {
  const t = await getTranslations({ locale, namespace: "propertyListings" });
  const cityLabelId = `${hrefBase.slice(1).replaceAll("/", "-")}-new-city-label`;
  const resultCount = new Intl.NumberFormat(locale).format(listings.length);

  return (
    <main className="property-listings-design-new" id="main-content">
      <header className="property-listings-new-heading">
        <div>
          <p>{typeLabel}</p>
          <h1>{activeCityLabel ?? title}</h1>
        </div>
        <span>
          {resultCount}
          {resultCountSuffix}
        </span>
      </header>

      <section aria-labelledby={cityLabelId}>
        <div className="property-listings-new-filter">
          <h2 id={cityLabelId}>{cityPrompt}</h2>
          <PropertyCityFilter
            activeCity={activeCity}
            cities={cities}
            design="new"
            hrefBase={hrefBase}
            labelId={cityLabelId}
            placeholder={filterPlaceholder}
          />
        </div>

        <div className="property-listings-new-list">
          {listings.length > 0 ? (
            listings.map((listing, index) => (
              <PropertyListingCardNew
                eager={index < 2}
                href={`${hrefBase}/${listing.slug}/`}
                key={listing.slug}
                listing={listing}
                locationLabel={getPropertyCityLabel(
                  locationLabels,
                  listing.city,
                )}
                typeLabel={typeLabel}
                viewLabel={viewLabel}
              />
            ))
          ) : (
            <div className="property-listings-new-empty">
              <h2>{emptyTitle}</h2>
              <p>{emptyDescription}</p>
            </div>
          )}
        </div>

        <p className="sr-only" role="status">
          {t("status", {
            count: listings.length,
            location: activeCityLabel
              ? t("location", { city: activeCityLabel })
              : "",
          })}
        </p>
      </section>
    </main>
  );
}
