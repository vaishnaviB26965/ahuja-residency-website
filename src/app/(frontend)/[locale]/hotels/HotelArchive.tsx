import { getPropertyArchivesContent } from "@/content/property-archives";
import type { Locale } from "@/i18n/locales";
import {
  localizePropertyListings,
  PropertyArchive,
} from "../_components/PropertyArchive";
import { hotelCities, hotels, type HotelCity } from "./data";

export function HotelArchive({
  activeCity,
  locale,
}: {
  activeCity?: HotelCity;
  locale: Locale;
}) {
  const content = getPropertyArchivesContent(locale).hotels;
  const localizedHotels = localizePropertyListings(hotels, content.listings);
  const visibleHotels = activeCity
    ? localizedHotels.filter((hotel) => hotel.city === activeCity)
    : localizedHotels;

  return (
    <PropertyArchive
      activeCity={activeCity}
      activeCityLabel={activeCity ? content.cities[activeCity] : undefined}
      cities={hotelCities.map((city) => ({
        label: content.cities[city],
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
