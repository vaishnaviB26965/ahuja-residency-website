import { getPropertyListingsContent } from "@/content/property-listings";
import {
  serviceApartmentCities,
  type ServiceApartmentCity,
} from "@/content/property-cities";
import type { Locale } from "@/i18n/locales";
import type { SiteDesign } from "@/design-review";
import { getPropertySearchContent } from "@/content/property-search";
import {
  PropertyListings,
} from "../_components/PropertyListings";
import { PropertyListingsNew } from "../_components/PropertyListingsNew";
import { getPropertyListings } from "../_data/propertyListings";

export async function ServiceApartmentListings({
  activeCity,
  design,
  locale,
}: {
  activeCity?: ServiceApartmentCity;
  design?: SiteDesign;
  locale: Locale;
}) {
  const listingsContent = (await getPropertyListingsContent(locale));
  const content = listingsContent.serviceApartments;
  const localizedApartments = await getPropertyListings(
    locale,
    "service-apartment",
  );
  const visibleApartments = activeCity
    ? localizedApartments.filter((apartment) => apartment.city === activeCity)
    : localizedApartments;

  if (design === "new") {
    const redesign = (await getPropertySearchContent(locale));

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
