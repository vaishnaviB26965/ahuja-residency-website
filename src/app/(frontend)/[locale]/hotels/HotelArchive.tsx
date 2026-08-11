import { PropertyArchive } from "../_components/PropertyArchive";
import { hotelCities, hotels, type HotelCity } from "./data";

export function HotelArchive({ activeCity }: { activeCity?: HotelCity }) {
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
