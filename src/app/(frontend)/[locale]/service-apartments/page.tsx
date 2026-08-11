import type { Metadata } from "next";
import { resolveArchiveCity } from "../_components/PropertyArchive";
import { serviceApartmentCities } from "./data";
import { ServiceApartmentArchive } from "./ServiceApartmentArchive";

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
  return <ServiceApartmentArchive activeCity={activeCity} />;
}
