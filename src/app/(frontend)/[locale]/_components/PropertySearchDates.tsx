"use client";

import { useState } from "react";

import { DateReadout } from "./DateReadout";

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
      <span className="property-search-label">{checkInLabel}<DateReadout value={arrival} /></span>
      <input className="property-search-select" type="date" name="check-in"
        value={arrival} required={Boolean(departure)}
        onInput={(event) => setArrival(event.currentTarget.value)} />
    </label>
    <label className="property-search-field property-search-date">
      <span className="property-search-label">{checkOutLabel}<DateReadout value={departure} /></span>
      <input className="property-search-select" type="date" name="check-out"
        value={departure} min={nextDay} required={Boolean(arrival)}
        onInput={(event) => setDeparture(event.currentTarget.value)} />
    </label>
  </>;
}
