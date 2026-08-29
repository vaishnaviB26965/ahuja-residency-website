import { getPropertyListingsContent } from "@/content/property-listings";
import {
  hotelCities,
  type HotelCity,
} from "@/content/property-cities";
import type { Locale } from "@/i18n/locales";
import {
  PropertyListings,
} from "../_components/PropertyListings";
import { getPropertyListings } from "../_data/propertyListings";

export async function HotelListings({
  activeCity,
  locale,
}: {
  activeCity?: HotelCity;
  locale: Locale;
}) {
  const listingsContent = getPropertyListingsContent(locale);
  const content = listingsContent.hotels;
  const localizedHotels = await getPropertyListings(locale, "hotel");
  const visibleHotels = activeCity
    ? localizedHotels.filter((hotel) => hotel.city === activeCity)
    : localizedHotels;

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
