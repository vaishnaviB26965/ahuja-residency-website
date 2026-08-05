import type { Metadata } from "next";
import { resolveArchiveCity } from "../_components/PropertyArchive";
import { hotelCities } from "./data";
import { HotelArchive } from "./HotelArchive";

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
  return <HotelArchive activeCity={activeCity} />;
}
