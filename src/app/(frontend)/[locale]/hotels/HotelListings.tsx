import { hotelCities, type HotelCity } from "@/content/property-cities";
import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";

import { getPropertySearchContent } from "@/content/property-search";
import { PropertyListingsNew } from "../_components/PropertyListingsNew";
import { getPropertyListings } from "../_data/propertyListings";

export async function HotelListings({
  activeCity,
  locale,
}: {
  activeCity?: HotelCity;

  locale: Locale;
}) {
  const listingsContent = await getPropertyListingsContent(locale);
  const content = listingsContent.hotels;
  const localizedHotels = await getPropertyListings(locale, "hotel");
  const visibleHotels = activeCity
    ? localizedHotels.filter((hotel) => hotel.city === activeCity)
    : localizedHotels;

  const redesign = await getPropertySearchContent(locale);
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
