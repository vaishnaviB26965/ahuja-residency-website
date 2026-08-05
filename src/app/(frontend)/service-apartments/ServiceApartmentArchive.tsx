import { PropertyArchive } from "../_components/PropertyArchive";
import {
  serviceApartmentCities,
  serviceApartments,
  type ServiceApartmentCity,
} from "./data";

export function ServiceApartmentArchive({
  activeCity,
}: {
  activeCity?: ServiceApartmentCity;
}) {
  const visibleApartments = activeCity
    ? serviceApartments.filter((apartment) => apartment.city === activeCity)
    : serviceApartments;

  return (
    <PropertyArchive
      activeCity={activeCity}
      cities={serviceApartmentCities}
      cityPrompt="Select A City For Service Apartments"
      filterPlaceholder="Service Apartments"
      hrefBase="/service-apartments"
      listings={visibleApartments}
      title="Service Apartments"
    />
  );
}
