import type { Metadata } from "next";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { resolveArchiveCity } from "../../_components/PropertyArchive";
import { getPropertyParams } from "../../_data/propertyContent";
import { serviceApartmentCities } from "../data";
import { ServiceApartmentArchive } from "../ServiceApartmentArchive";

const cityMetadata: Record<string, Metadata> = {
  ahmedabad: { title: "Ahmedabad Archives - Ahuja Residences" },
  chennai: { title: "Chennai Archives - Ahuja Residences" },
  delhi: {
    description:
      "Stay in fully furnished luxury service apartments in Delhi by Ahuja Residences, located near South Delhi’s embassy belt and Lutyens Zone for a comfortable city experience.",
    title: "Luxury Service Apartments in Delhi | Ahuja Residences",
  },
  gurugram: {
    description:
      "Looking for service apartments in Gurgaon or Gurugram? Ahuja Residences offers furnished 2, 3 & 4 BHK serviced apartments near Golf Course Road. Book now!",
    title: "Serviced Apartments Gurgaon & Gurugram | Ahuja Residences",
  },
  mumbai: { title: "Mumbai Archives - Ahuja Residences" },
};

export function generateStaticParams() {
  return [
    ...getPropertyParams("service-apartment"),
    ...serviceApartmentCities.map((city) => ({ slug: city.toLowerCase() })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = resolveArchiveCity(serviceApartmentCities, slug);

  return city
    ? cityMetadata[city.toLowerCase()]
    : getPropertyMetadata(slug, "service-apartment");
}

export default async function ServiceApartmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = resolveArchiveCity(serviceApartmentCities, slug);

  return city ? (
    <ServiceApartmentArchive activeCity={city} />
  ) : (
    <PropertyPage slug={slug} propertyType="service-apartment" />
  );
}
