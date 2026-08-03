import type { Metadata } from "next";
import {
  PropertyArchive,
  resolveArchiveCity,
} from "../_components/PropertyArchive";
import { hotelCities, hotels } from "./data";

export const metadata: Metadata = {
  title:
    "Hotel Near Me for Comfortable Stays | Hotel Booking & Room Types | Ahuja Residences",
  description:
    "Book hotel near me with Ahuja Residences. Explore premium hotel room types, easy hotel booking, comfortable stays, and hotels nearby for business and leisure travel.",
};

export default async function HotelsPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string | string[] }>;
}) {
  const activeCity = resolveArchiveCity(
    hotelCities,
    (await searchParams).city,
  );
  const visibleHotels = activeCity
    ? hotels.filter((hotel) => hotel.city === activeCity)
    : hotels;

  return (
    <PropertyArchive
      activeCity={activeCity}
      cities={hotelCities}
      cityPrompt="Select A City For Hotel"
      filterPlaceholder="Hotels"
      hrefBase="/hotels"
      listings={visibleHotels}
      title="Hotels"
    />
  );
}
