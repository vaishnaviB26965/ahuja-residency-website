"use client";

import type { SiteDesign } from "@/design-review";
import { DateReadout } from "../DateReadout";
import { useLocale, useTranslations } from "next-intl";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import {
  buildBookingUrl,
  type BookingConfig,
} from "../../_data/booking";

const inputClassName =
  "mt-2 h-[50px] w-full border border-[#dedede] bg-[#e8e8de] px-3 text-sm font-normal text-[#242424] focus:border-brand focus:outline-2 focus:outline-offset-1 focus:outline-brand";

const labelClassName =
  "block text-[15px] leading-[27px] font-normal text-[#555]";

type BookingDates = {
  checkIn: string;
  checkOut: string;
};

export function PropertyBookingForm({
  booking,
  design,
  propertyName,
}: {
  booking: BookingConfig;
  design?: SiteDesign;
  propertyName: string;
}) {
  const usesNewDesign = design === "new";
  const locale = useLocale();
  const t = useTranslations("propertyAction");
  const [dates, setDates] = useState<BookingDates | null>(null);
  const currentUtcDate = useSyncExternalStore(
    subscribeToNothing,
    getCurrentUtcDate,
    getServerUtcDate,
  );
  const activeDates =
    dates ?? (currentUtcDate ? createInitialDates(currentUtcDate) : null);
  const checkOutMin = activeDates?.checkIn
    ? addDays(activeDates.checkIn, 1)
    : "";
  const checkOutMax = activeDates?.checkIn
    ? addDays(activeDates.checkIn, 30)
    : "";

  function handleCheckInChange(value: string) {
    if (!value) {
      setDates((current) => {
        const baseline = current ?? activeDates;
        return baseline
          ? {
              ...baseline,
              checkIn: "",
            }
          : baseline;
      });
      return;
    }

    const checkOutMin = addDays(value, 1);

    setDates((current) => {
      const baseline = current ?? activeDates;
      return baseline
        ? {
            ...baseline,
            checkIn: value,
            checkOut:
              !baseline.checkOut || baseline.checkOut < checkOutMin
                ? checkOutMin
                : baseline.checkOut,
          }
        : baseline;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const destination = buildBookingUrl(
      booking,
      {
        adults: Number(formData.get("adult_no")),
        checkIn: String(formData.get("in-date")),
        checkOut: String(formData.get("out-date")),
        children: Number(formData.get("children_no")),
        rooms: Number(formData.get("room_count")),
      },
      new URLSearchParams(window.location.search),
    );

    window.location.assign(destination);
  }

  return (
    <form
      aria-label={t("bookingLabel", { propertyName })}
      className="mt-5 space-y-8"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-[15px] lg:flex-row lg:justify-between">
        <label
          className={`${labelClassName} w-full sm:w-[46%]`}
          htmlFor="property-booking-check-in"
        >
          {t(usesNewDesign ? "checkInLabel" : "bookingCheckInDate")}
          {usesNewDesign ? <DateReadout value={activeDates?.checkIn} /> : null}
          <input
            className={inputClassName}
            id="property-booking-check-in"
            disabled={!activeDates}
            max={currentUtcDate ? addDays(currentUtcDate, 30) : ""}
            min={currentUtcDate}
            name="in-date"
            onChange={(event) => handleCheckInChange(event.currentTarget.value)}
            required
            type="date"
            value={activeDates?.checkIn ?? ""}
          />
        </label>
        <label
          className={`${labelClassName} w-full sm:w-[46%]`}
          htmlFor="property-booking-check-out"
        >
          {t(usesNewDesign ? "checkOutLabel" : "bookingCheckOutDate")}
          {usesNewDesign ? <DateReadout value={activeDates?.checkOut} /> : null}
          <input
            className={inputClassName}
            id="property-booking-check-out"
            disabled={!activeDates}
            max={checkOutMax}
            min={checkOutMin}
            name="out-date"
            onChange={(event) => {
              const checkOut = event.currentTarget.value;
              setDates((current) => {
                const baseline = current ?? activeDates;
                return baseline
                  ? {
                      ...baseline,
                      checkOut,
                    }
                  : baseline;
              });
            }}
            required
            type="date"
            value={activeDates?.checkOut ?? ""}
          />
        </label>
      </div>

      <fieldset className="border-0 p-0">
        <legend className="mb-3 text-[15px] leading-[27px] font-normal text-brand">
          {t(usesNewDesign ? "roomsAndGuestsLabel" : "roomDetails")}
        </legend>
        <div className="grid gap-5">
          <NumberField
            defaultValue={1}
            id="property-booking-adults"
            label={t(usesNewDesign ? "adultsLabel" : "numberOfAdults")}
            min={1}
            name="adult_no"
          />
          <NumberField
            defaultValue={0}
            id="property-booking-children"
            label={t(usesNewDesign ? "childrenLabel" : "numberOfChildren")}
            min={0}
            name="children_no"
          />
          <NumberField
            defaultValue={1}
            id="property-booking-rooms"
            label={t(usesNewDesign ? "roomsLabel" : "numberOfRooms")}
            min={1}
            name="room_count"
          />
        </div>
      </fieldset>

      {locale === "ja" ? (
        <p className="text-sm leading-6 text-[#b42318]">
          {t("bookingEnglishNotice")}
        </p>
      ) : null}

      <button
        className="font-display block h-[50px] w-full rounded-full bg-[#07324c] px-6 text-center text-lg leading-5 font-normal text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        disabled={!activeDates}
        type="submit"
      >
        {t("bookNow")}
      </button>
    </form>
  );
}

function NumberField({
  id,
  label,
  ...inputProps
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
}) {
  return (
    <label className={labelClassName} htmlFor={id}>
      {label}
      <input
        className={inputClassName}
        id={id}
        required
        step={1}
        type="number"
        {...inputProps}
      />
    </label>
  );
}

function createInitialDates(checkIn: string): BookingDates {
  const checkOut = addDays(checkIn, 1);

  return {
    checkIn,
    checkOut,
  };
}

function getCurrentUtcDate() {
  return new Date().toISOString().split("T")[0];
}

function getServerUtcDate() {
  return "";
}

function subscribeToNothing() {
  return () => {};
}

function addDays(date: string, days: number) {
  const value = new Date(`${date}T00:00:00.000Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().split("T")[0];
}
