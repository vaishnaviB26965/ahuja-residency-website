import { getPropertyListingsContent } from "@/content/property-listings";
import {
  serviceApartmentCities,
  type ServiceApartmentCity,
} from "@/content/property-cities";
import type { Locale } from "@/i18n/locales";
import {
  PropertyListings,
} from "../_components/PropertyListings";
import { getPropertyListings } from "../_data/propertyListings";

export async function ServiceApartmentListings({
  activeCity,
  locale,
}: {
  activeCity?: ServiceApartmentCity;
  locale: Locale;
}) {
  const listingsContent = getPropertyListingsContent(locale);
  const content = listingsContent.serviceApartments;
  const localizedApartments = await getPropertyListings(
    locale,
    "service-apartment",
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
