import { getPropertyListingsContent } from "@/content/property-listings";
import {
  hotelCities,
  type HotelCity,
} from "@/content/property-cities";
import type { Locale } from "@/i18n/locales";
import type { SiteDesign } from "@/design-review";
import { getPropertySearchContent } from "@/content/property-search";
import {
  PropertyListings,
} from "../_components/PropertyListings";
import { PropertyListingsNew } from "../_components/PropertyListingsNew";
import { getPropertyListings } from "../_data/propertyListings";

export async function HotelListings({
  activeCity,
  design,
  locale,
}: {
  activeCity?: HotelCity;
  design?: SiteDesign;
  locale: Locale;
}) {
  const listingsContent = (await getPropertyListingsContent(locale));
  const content = listingsContent.hotels;
  const localizedHotels = await getPropertyListings(locale, "hotel");
  const visibleHotels = activeCity
    ? localizedHotels.filter((hotel) => hotel.city === activeCity)
    : localizedHotels;

  if (design === "new") {
    const redesign = (await getPropertySearchContent(locale));

    return (
      <PropertyListingsNew
        activeCity={activeCity}
        activeCityLabel={
          activeCity ? listingsContent.cities[activeCity] : undefined
        }
        cities={hotelCities.map((city) => ({
          label: listingsContent.cities[city],
          value: city,
        }))}
        cityPrompt={content.cityPrompt}
        emptyDescription={redesign.noResults.description}
        emptyTitle={redesign.noResults.title}
        filterPlaceholder={content.filterPlaceholder}
        hrefBase="/hotels"
        listings={visibleHotels}
        locationLabels={listingsContent.cities}
        locale={locale}
        resultCountSuffix={redesign.redesign.resultCountSuffix}
        title={content.title}
        typeLabel={redesign.redesign.hotelLabel}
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
      cities={hotelCities.map((city) => ({
        label: listingsContent.cities[city],
        value: city,
      }))}
      cityPrompt={content.cityPrompt}
      filterPlaceholder={content.filterPlaceholder}
      hrefBase="/hotels"
      listings={visibleHotels}
      locale={locale}
      title={content.title}
    />
  );
}
