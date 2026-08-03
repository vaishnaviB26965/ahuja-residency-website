import type { Metadata } from "next";
import {
  PropertyArchive,
  resolveArchiveCity,
} from "../_components/PropertyArchive";
import {
  serviceApartmentCities,
  serviceApartments,
} from "./data";

export const metadata: Metadata = {
  title: "Best Serviced Apartments in India | Ahuja Residences",
  description:
    "India's best serviced residences & service accommodation across Delhi, Gurugram, Mumbai, Chennai & Ahmedabad. Premium furnished apartments. Book now!",
};

export default async function ServiceApartmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string | string[] }>;
}) {
  const activeCity = resolveArchiveCity(
    serviceApartmentCities,
    (await searchParams).city,
  );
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
