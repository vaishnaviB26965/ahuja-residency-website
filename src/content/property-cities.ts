export const hotelCities = ["Delhi", "Gurugram", "Noida", "Pune"] as const;

export type HotelCity = (typeof hotelCities)[number];

export const serviceApartmentCities = [
  "Ahmedabad",
  "Chennai",
  "Delhi",
  "Gurugram",
  "Mumbai",
] as const;

export type ServiceApartmentCity = (typeof serviceApartmentCities)[number];

export type PropertyCity = HotelCity | ServiceApartmentCity;

const propertyCityBySlug: Readonly<Record<string, PropertyCity>> = {
  ahmedabad: "Ahmedabad",
  chennai: "Chennai",
  delhi: "Delhi",
  gurugram: "Gurugram",
  mumbai: "Mumbai",
  noida: "Noida",
  pune: "Pune",
};

export function getPropertyCityFromSlug(slug: string): PropertyCity {
  const city = propertyCityBySlug[slug];
  if (!city) {
    throw new Error(`Property city slug is not supported: ${slug}`);
  }

  return city;
}
