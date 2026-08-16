import { getPropertyArchivesContent } from "@/content/property-archives";
import type { Locale } from "@/i18n/locales";
import {
  localizePropertyListings,
  PropertyArchive,
} from "../_components/PropertyArchive";
import {
  serviceApartmentCities,
  serviceApartments,
  type ServiceApartmentCity,
} from "./data";

export function ServiceApartmentArchive({
  activeCity,
  locale,
}: {
  activeCity?: ServiceApartmentCity;
  locale: Locale;
}) {
  const content = getPropertyArchivesContent(locale).serviceApartments;
  const localizedApartments = localizePropertyListings(
    serviceApartments,
    content.listings,
  );
  const visibleApartments = activeCity
    ? localizedApartments.filter((apartment) => apartment.city === activeCity)
    : localizedApartments;

  return (
    <PropertyArchive
      activeCity={activeCity}
      activeCityLabel={activeCity ? content.cities[activeCity] : undefined}
      cities={serviceApartmentCities.map((city) => ({
        label: content.cities[city],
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
