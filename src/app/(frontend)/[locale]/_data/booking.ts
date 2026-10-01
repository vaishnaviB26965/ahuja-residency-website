import { campaignParameterNames, readCampaignParameters, type CampaignParameters } from "../../../../campaign-parameters.ts";

export type BookingConfig =
  | {
      hotelId: string;
      provider: "bookmystay";
    }
  | {
      chainId: string;
      hotelId: string;
      provider: "synxis";
    };

export type BookingSelection = {
  adults: number;
  checkIn: string;
  checkOut: string;
  children: number;
  rooms: number;
};

export function buildBookingUrl(
  booking: BookingConfig,
  selection: BookingSelection,
  sourceSearchParams = new URLSearchParams(),
) {
  assertSelection(selection);
  const tracking = readCampaignParameters(sourceSearchParams);

  return booking.provider === "bookmystay"
    ? buildBookMyStayUrl(booking, selection, tracking)
    : buildSynxisUrl(booking, selection, tracking);
}

function buildBookMyStayUrl(
  booking: Extract<BookingConfig, { provider: "bookmystay" }>,
  selection: BookingSelection,
  tracking: CampaignParameters,
) {
  const params = new URLSearchParams();
  appendTrackingParameters(params, tracking, "brandWebsite");

  return `https://bookmystay.io/rooms/${booking.hotelId}/${selection.checkIn}/${selection.checkOut}/${selection.adults}/${selection.children}?${params}`;
}

function buildSynxisUrl(
  booking: Extract<BookingConfig, { provider: "synxis" }>,
  selection: BookingSelection,
  tracking: CampaignParameters,
) {
  const rooms = Math.min(selection.rooms, selection.adults);
  const params = new URLSearchParams();

  params.set("Hotel", booking.hotelId);
  params.set("Chain", booking.chainId);
  params.set("arrive", formatSynxisDate(selection.checkIn));
  params.set("depart", formatSynxisDate(selection.checkOut));
  params.set("adult", String(selection.adults));
  params.set("child", String(selection.children));
  params.set("rooms", String(rooms));
  params.set("locale", "en-US");
  appendTrackingParameters(params, tracking, "AhujaResidences");

  return `https://be.synxis.com/?${params}`;
}

function appendTrackingParameters(
  params: URLSearchParams,
  tracking: CampaignParameters,
  defaultSource: string,
) {
  if (Object.keys(tracking).length === 0) {
    params.set("utm_source", defaultSource);
    return;
  }

  for (const name of campaignParameterNames) {
    const value = tracking[name];
    if (value) {
      params.set(name, value);
    }
  }
}

function formatSynxisDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${month}/${day}/${year}`;
}

function assertSelection(selection: BookingSelection) {
  if (!isIsoCalendarDate(selection.checkIn)) {
    throw new Error("Check-in must use YYYY-MM-DD format.");
  }
  if (!isIsoCalendarDate(selection.checkOut)) {
    throw new Error("Check-out must use YYYY-MM-DD format.");
  }
  if (selection.checkOut <= selection.checkIn) {
    throw new Error("Check-out must be after check-in.");
  }

  for (const [name, value, minimum] of [
    ["Adults", selection.adults, 1],
    ["Children", selection.children, 0],
    ["Rooms", selection.rooms, 1],
  ] as const) {
    if (!Number.isSafeInteger(value) || value < minimum) {
      throw new Error(`${name} must be an integer of at least ${minimum}.`);
    }
  }
}

function isIsoCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.valueOf()) &&
    date.toISOString().slice(0, 10) === value
  );
}
