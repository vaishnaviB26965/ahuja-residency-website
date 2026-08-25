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

const bookMyStayBooking = {
  hotelId: "41421",
  provider: "bookmystay",
};

test("keeps every migrated provider configuration out of the frontend snapshot", () => {
  assert.deepEqual(propertyBookingConfigs, {});
  assert.equal(getPropertyBookingConfig("ahuja-residency-sunder-nagar"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residency-noida"), null);
  assert.equal(getPropertyBookingConfig("air-by-ahuja-residences"), null);
  assert.equal(getPropertyBookingConfig("ar-suites-klj-square"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residency-sage"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residences-gcr"), null);
  assert.equal(getPropertyBookingConfig("hays-air-by-ahuja-residences"), null);
  assert.equal(getPropertyBookingConfig("ar-suites-fontana-bay"), null);
  assert.equal(getPropertyBookingConfig("ar-suites-jewels-royale"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residency-parklane"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residency-city-centre"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residency-cybercity-2"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residency-dlf-phase-2"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residency-mayfield-garden"), null);
  assert.equal(getPropertyBookingConfig("ahuja-residency-cyber-city-1"), null);
  assert.equal(getPropertyBookingConfig("ar-suites-sohna-road"), null);
  assert.equal(getPropertyBookingConfig("service-apartment"), null);
  assert.equal(getPropertyBookingConfig("__proto__"), null);
});

test("builds the production BookMyStay handoff", () => {
  assert.equal(
    buildBookingUrl(bookMyStayBooking, selection),
    "https://bookmystay.io/rooms/41421/2026-08-25/2026-08-28/2/1?utm_source=brandWebsite",
  );
  assert.equal(
    buildBookingUrl(bookMyStayBooking, { ...selection, rooms: 1 }),
    buildBookingUrl(bookMyStayBooking, { ...selection, rooms: 99 }),
    "BookMyStay ignores the room-count field in production",
  );
});

test("forwards only audited tracking parameters in WordPress order", () => {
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
    buildBookingUrl(bookMyStayBooking, selection, source),
    "https://bookmystay.io/rooms/41421/2026-08-25/2026-08-28/2/1?utm_source=sourceX&utm_medium=mediumX&utm_campaign=campaignX&utm_term=termX&utm_content=contentX&gclid=gX&fbclid=fbX",
  );
  assert.equal(
    buildBookingUrl(
      bookMyStayBooking,
      selection,
      new URLSearchParams({ utm_medium: "mediumX" }),
    ),
    "https://bookmystay.io/rooms/41421/2026-08-25/2026-08-28/2/1?utm_medium=mediumX",
    "production adds a default source only when every tracking field is empty",
  );
  assert.equal(
    buildBookingUrl(
      bookMyStayBooking,
      selection,
      new URLSearchParams("utm_source=old&utm_source=new"),
    ),
    "https://bookmystay.io/rooms/41421/2026-08-25/2026-08-28/2/1?utm_source=old",
    "the production browser redirect keeps the first repeated value",
  );
});

test("builds the production SynXis first-hop redirect", () => {
  const booking = {
    chainId: "34682",
    hotelId: "96787",
    provider: "synxis",
  };

  assert.equal(
    buildBookingUrl(booking, selection),
    "https://be.synxis.com/?Hotel=96787&Chain=34682&arrive=08%2F25%2F2026&depart=08%2F28%2F2026&adult=2&child=1&rooms=2&locale=en-US&utm_source=AhujaResidences",
  );
  assert.equal(
    buildBookingUrl(
      booking,
      { ...selection, rooms: 1 },
      new URLSearchParams({ gclid: "gX" }),
    ),
    "https://be.synxis.com/?Hotel=96787&Chain=34682&arrive=08%2F25%2F2026&depart=08%2F28%2F2026&adult=2&child=1&rooms=1&locale=en-US&gclid=gX",
  );
});

test("rejects an invalid booking selection", () => {
  assert.throws(
    () =>
      buildBookingUrl(bookMyStayBooking, {
        ...selection,
        checkOut: selection.checkIn,
      }),
    /Check-out must be after check-in/,
  );
  assert.throws(
    () => buildBookingUrl(bookMyStayBooking, { ...selection, rooms: 0 }),
    /Rooms must be an integer of at least 1/,
  );
  assert.throws(
    () =>
      buildBookingUrl(bookMyStayBooking, {
        ...selection,
        checkIn: "2026-02-30",
      }),
    /Check-in must use YYYY-MM-DD format/,
  );
});
