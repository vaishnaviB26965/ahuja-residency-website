import {
  serviceApartmentCities,
  type ServiceApartmentCity,
} from "@/content/property-cities";
import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";

import { getPropertySearchContent } from "@/content/property-search";
import { PropertyListingsNew } from "../_components/PropertyListingsNew";
import { getPropertyListings } from "../_data/propertyListings";

export async function ServiceApartmentListings({
  activeCity,
  locale,
}: {
  activeCity?: ServiceApartmentCity;

  locale: Locale;
}) {
  const listingsContent = await getPropertyListingsContent(locale);
  const content = listingsContent.serviceApartments;
  const localizedApartments = await getPropertyListings(
    locale,
    "service-apartment",
  );
  const visibleApartments = activeCity
    ? localizedApartments.filter((apartment) => apartment.city === activeCity)
    : localizedApartments;

  const redesign = await getPropertySearchContent(locale);
  return (
    <PropertyListingsNew
      activeCity={activeCity}
      activeCityLabel={
        activeCity ? listingsContent.cities[activeCity] : undefined
      }
      cities={serviceApartmentCities.map((city) => ({
        label: listingsContent.cities[city],
        value: city,
      }))}
      cityPrompt={content.cityPrompt}
      emptyDescription={redesign.noResults.description}
      emptyTitle={redesign.noResults.title}
      filterPlaceholder={content.filterPlaceholder}
      hrefBase="/service-apartments"
      listings={visibleApartments}
      locationLabels={listingsContent.cities}
      locale={locale}
      resultCountSuffix={redesign.redesign.resultCountSuffix}
      title={content.title}
      typeLabel={redesign.redesign.serviceApartmentLabel}
      viewLabel={redesign.redesign.viewProperty}
    />
  );
}
