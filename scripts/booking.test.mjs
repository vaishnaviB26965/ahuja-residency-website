import assert from "node:assert/strict";
import test from "node:test";

import {
  buildBookingUrl,
  getPropertyBookingConfig,
  propertyBookingConfigs,
} from "../src/app/(frontend)/[locale]/_data/booking.ts";

const selection = {
  adults: 2,
  checkIn: "2026-08-25",
  checkOut: "2026-08-28",
  children: 1,
  rooms: 3,
};

test("keeps the audited provider configuration for all 16 hotels", () => {
  assert.deepEqual(propertyBookingConfigs, {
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
  });
  assert.equal(getPropertyBookingConfig("service-apartment"), null);
  assert.equal(getPropertyBookingConfig("__proto__"), null);
});

test("builds the production BookMyStay handoff", () => {
  const booking = getPropertyBookingConfig("ahuja-residences-gcr");

  assert.equal(
    buildBookingUrl(booking, selection),
    "https://bookmystay.io/rooms/41419/2026-08-25/2026-08-28/2/1?utm_source=brandWebsite",
  );
  assert.equal(
    buildBookingUrl(booking, { ...selection, rooms: 1 }),
    buildBookingUrl(booking, { ...selection, rooms: 99 }),
    "BookMyStay ignores the room-count field in production",
  );
});

test("forwards only audited tracking parameters in WordPress order", () => {
  const booking = getPropertyBookingConfig("ahuja-residences-gcr");
  const source = new URLSearchParams({
    fbclid: "fbX",
    gclid: "gX",
    other: "ignored",
    utm_campaign: "campaignX",
    utm_content: "contentX",
    utm_medium: "mediumX",
    utm_source: "sourceX",
    utm_term: "termX",
  });

  assert.equal(
    buildBookingUrl(booking, selection, source),
    "https://bookmystay.io/rooms/41419/2026-08-25/2026-08-28/2/1?utm_source=sourceX&utm_medium=mediumX&utm_campaign=campaignX&utm_term=termX&utm_content=contentX&gclid=gX&fbclid=fbX",
  );
  assert.equal(
    buildBookingUrl(
      booking,
      selection,
      new URLSearchParams({ utm_medium: "mediumX" }),
    ),
    "https://bookmystay.io/rooms/41419/2026-08-25/2026-08-28/2/1?utm_medium=mediumX",
    "production adds a default source only when every tracking field is empty",
  );
  assert.equal(
    buildBookingUrl(
      booking,
      selection,
      new URLSearchParams("utm_source=old&utm_source=new"),
    ),
    "https://bookmystay.io/rooms/41419/2026-08-25/2026-08-28/2/1?utm_source=old",
    "the production browser redirect keeps the first repeated value",
  );
});

test("builds the production SynXis first-hop redirect", () => {
  const booking = getPropertyBookingConfig("ahuja-residency-sunder-nagar");

  assert.equal(
    buildBookingUrl(booking, selection),
    "https://be.synxis.com/?Hotel=96788&Chain=34682&arrive=08%2F25%2F2026&depart=08%2F28%2F2026&adult=2&child=1&rooms=2&locale=en-US&utm_source=AhujaResidences",
  );
  assert.equal(
    buildBookingUrl(
      booking,
      { ...selection, rooms: 1 },
      new URLSearchParams({ gclid: "gX" }),
    ),
    "https://be.synxis.com/?Hotel=96788&Chain=34682&arrive=08%2F25%2F2026&depart=08%2F28%2F2026&adult=2&child=1&rooms=1&locale=en-US&gclid=gX",
  );
});

test("rejects an invalid booking selection", () => {
  const booking = getPropertyBookingConfig("ahuja-residences-gcr");

  assert.throws(
    () =>
      buildBookingUrl(booking, {
        ...selection,
        checkOut: selection.checkIn,
      }),
    /Check-out must be after check-in/,
  );
  assert.throws(
    () => buildBookingUrl(booking, { ...selection, rooms: 0 }),
    /Rooms must be an integer of at least 1/,
  );
  assert.throws(
    () =>
      buildBookingUrl(booking, {
        ...selection,
        checkIn: "2026-02-30",
      }),
    /Check-in must use YYYY-MM-DD format/,
  );
});
