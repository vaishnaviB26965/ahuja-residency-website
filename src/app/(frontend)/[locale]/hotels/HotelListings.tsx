import { getPropertyListingsContent } from "@/content/property-listings";
import type { Locale } from "@/i18n/locales";
import {
  localizePropertyListings,
  PropertyListings,
} from "../_components/PropertyListings";
import { hotelCities, hotels, type HotelCity } from "./data";

export function HotelListings({
  activeCity,
  locale,
}: {
  activeCity?: HotelCity;
  locale: Locale;
}) {
  const listingsContent = getPropertyListingsContent(locale);
  const content = listingsContent.hotels;
  const localizedHotels = localizePropertyListings(hotels, content.listings);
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
