import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import {
  localizePropertyListings,
  PropertyListings,
} from "../_components/PropertyListings";
import {
  serviceApartmentCities,
  serviceApartments,
  type ServiceApartmentCity,
} from "./data";

export function ServiceApartmentListings({
  activeCity,
  locale,
}: {
  activeCity?: ServiceApartmentCity;
  locale: Locale;
}) {
  const listingsContent = getPropertyListingsContent(locale);
  const content = listingsContent.serviceApartments;
  const localizedApartments = localizePropertyListings(
    serviceApartments,
    content.listings,
  );
  const visibleApartments = activeCity
    ? localizedApartments.filter((apartment) => apartment.city === activeCity)
    : localizedApartments;

  return (
    <PropertyListings
      activeCity={activeCity}
      activeCityLabel={
        activeCity ? listingsContent.cities[activeCity] : undefined
      }
      cities={serviceApartmentCities.map((city) => ({
        label: listingsContent.cities[city],
        value: city,
      }))}
      cityPrompt={content.cityPrompt}
      filterPlaceholder={content.filterPlaceholder}
      hrefBase="/service-apartments"
      listings={visibleApartments}
      locale={locale}
      title={content.title}
    />
  );
}
