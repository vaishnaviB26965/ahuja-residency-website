"use client";

import { useState } from "react";

export function PropertySearchDates({
  checkInLabel, checkOutLabel, checkIn = "", checkOut = "",
}: {
  checkInLabel: string;
  checkOutLabel: string;
  checkIn?: string;
  checkOut?: string;
}) {
  const [arrival, setArrival] = useState(checkIn);
  const [departure, setDeparture] = useState(checkOut);
  const nextDay = arrival && Number.isFinite(Date.parse(arrival))
    ? new Date(Date.parse(arrival) + 86_400_000).toISOString().slice(0, 10)
    : undefined;

  return <>
    <label className="property-search-field property-search-date">
      <span className="property-search-label">{checkInLabel}</span>
      <input className="property-search-select" type="date" name="check-in"
        value={arrival} required={Boolean(departure)}
        onChange={(event) => setArrival(event.target.value)} />
    </label>
    <label className="property-search-field property-search-date">
      <span className="property-search-label">{checkOutLabel}</span>
      <input className="property-search-select" type="date" name="check-out"
        value={departure} min={nextDay} required={Boolean(arrival)}
        onChange={(event) => setDeparture(event.target.value)} />
    </label>
  </>;
}
