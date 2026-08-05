import type { Metadata } from "next";
import {
  getPropertyMetadata,
  PropertyPage,
} from "../../_components/PropertyPage";
import { resolveArchiveCity } from "../../_components/PropertyArchive";
import { getPropertyParams } from "../../_data/propertyContent";
import { hotelCities } from "../data";
import { HotelArchive } from "../HotelArchive";

const cityMetadata: Record<string, Metadata> = {
  delhi: {
    description:
      "Looking for a hotel in Delhi near airport? Enjoy hotel booking Delhi with Ahuja Residences. Stay at boutique hotels Delhi for comfort, convenience, and a relaxing stay.",
    title: "Stay Near Delhi Airport at Our Boutique Hotels in Delhi | Ahuja Residences",
  },
  gurugram: {
    description:
      "Looking for 3 star hotels in Gurugram? Book hotels in Gurgaon with Ahuja Residences and stay in Sector 25, Sector 51, or Sector 83 with modern comforts.",
    title: "Book Your Stay at the Best Hotels in Gurgaon | Ahuja Residences",
  },
  noida: {
    description:
      "Enjoy a comfortable stay at hotel booking Noida, Sector 44 close to business hubs, shopping destinations, and key attractions in the city.",
    title: "Hotel Booking Noida Sector 44 | Ahuja Residences",
  },
  pune: {
    description:
      "Looking for hotel rooms in Pune? Enjoy seamless hotel booking in Pune with Ahuja Residences, offering comfortable stays for business and leisure travelers.",
    title: "Hotel Rooms in Pune with Easy Hotel Booking | Ahuja Residences",
  },
};

export function generateStaticParams() {
  return [
    ...getPropertyParams("hotel"),
    ...hotelCities.map((city) => ({ slug: city.toLowerCase() })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = resolveArchiveCity(hotelCities, slug);

  return city
    ? cityMetadata[city.toLowerCase()]
    : getPropertyMetadata(slug, "hotel");
}

export default async function HotelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = resolveArchiveCity(hotelCities, slug);

  return city ? (
    <HotelArchive activeCity={city} />
  ) : (
    <PropertyPage slug={slug} propertyType="hotel" />
  );
}
