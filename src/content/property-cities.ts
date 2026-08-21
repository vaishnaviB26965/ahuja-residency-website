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
