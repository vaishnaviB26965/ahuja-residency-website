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

export const propertyBookingConfigs = {
  "ahuja-residences-gcr": {
    hotelId: "41419",
    provider: "bookmystay",
  },
  "ahuja-residency-city-centre": {
    hotelId: "69869",
    provider: "bookmystay",
  },
  "ahuja-residency-cyber-city-1": {
    hotelId: "41417",
    provider: "bookmystay",
  },
  "ahuja-residency-cybercity-2": {
    hotelId: "41413",
    provider: "bookmystay",
  },
  "ahuja-residency-dlf-phase-2": {
    hotelId: "41415",
    provider: "bookmystay",
  },
  "ahuja-residency-mayfield-garden": {
    hotelId: "41416",
    provider: "bookmystay",
  },
  "ahuja-residency-noida": {
    hotelId: "41408",
    provider: "bookmystay",
  },
  "ahuja-residency-parklane": {
    hotelId: "41405",
    provider: "bookmystay",
  },
  "ahuja-residency-sage": {
    hotelId: "41418",
    provider: "bookmystay",
  },
  "ahuja-residency-sunder-nagar": {
    chainId: "34682",
    hotelId: "96788",
    provider: "synxis",
  },
  "air-by-ahuja-residences": {
    chainId: "34682",
    hotelId: "96784",
    provider: "synxis",
  },
  "ar-suites-fontana-bay": {
    hotelId: "41411",
    provider: "bookmystay",
  },
  "ar-suites-jewels-royale": {
    chainId: "34682",
    hotelId: "96787",
    provider: "synxis",
  },
  "ar-suites-klj-square": {
    chainId: "34682",
    hotelId: "96786",
    provider: "synxis",
  },
  "ar-suites-sohna-road": {
    hotelId: "41421",
    provider: "bookmystay",
  },
  "hays-air-by-ahuja-residences": {
    hotelId: "41420",
    provider: "bookmystay",
  },
} as const satisfies Record<string, BookingConfig>;

const trackingParameterNames = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

type TrackingParameter = (typeof trackingParameterNames)[number];
type TrackingParameters = Partial<Record<TrackingParameter, string>>;

export function getPropertyBookingConfig(slug: string): BookingConfig | null {
  return Object.hasOwn(propertyBookingConfigs, slug)
    ? propertyBookingConfigs[slug as keyof typeof propertyBookingConfigs]
    : null;
}

export function buildBookingUrl(
  booking: BookingConfig,
  selection: BookingSelection,
  sourceSearchParams = new URLSearchParams(),
) {
  assertSelection(selection);
  const tracking = getTrackingParameters(sourceSearchParams);

  return booking.provider === "bookmystay"
    ? buildBookMyStayUrl(booking, selection, tracking)
    : buildSynxisUrl(booking, selection, tracking);
}

function buildBookMyStayUrl(
  booking: Extract<BookingConfig, { provider: "bookmystay" }>,
  selection: BookingSelection,
  tracking: TrackingParameters,
) {
  const params = new URLSearchParams();
  appendTrackingParameters(params, tracking, "brandWebsite");

  return `https://bookmystay.io/rooms/${booking.hotelId}/${selection.checkIn}/${selection.checkOut}/${selection.adults}/${selection.children}?${params}`;
}

function buildSynxisUrl(
  booking: Extract<BookingConfig, { provider: "synxis" }>,
  selection: BookingSelection,
  tracking: TrackingParameters,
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

function getTrackingParameters(searchParams: URLSearchParams) {
  const tracking: TrackingParameters = {};

  for (const name of trackingParameterNames) {
    const value = searchParams.get(name);
    if (value) {
      tracking[name] = value;
    }
  }

  return tracking;
}

function appendTrackingParameters(
  params: URLSearchParams,
  tracking: TrackingParameters,
  defaultSource: string,
) {
  if (Object.keys(tracking).length === 0) {
    params.set("utm_source", defaultSource);
    return;
  }

  for (const name of trackingParameterNames) {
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
