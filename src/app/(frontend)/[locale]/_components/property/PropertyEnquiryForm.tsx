"use client";

import { useEnquiryForm, EnquiryHoneypot } from "@/enquiries/use-enquiry-form";
import { EnquiryConfirmation } from "@/enquiries/EnquiryConfirmation";
import { useTranslations } from "next-intl";
import type { PropertyType } from "../../_data/propertyContent";

const inputClassName =
  "mt-2 h-12 w-full disabled:cursor-not-allowed border border-[#d9d9d9] bg-[#f4f4ef] px-4 text-base text-[#555] disabled:opacity-100";

const labelClassName = "block text-sm font-semibold text-[#242424]";

export function PropertyEnquiryForm({
  propertyName,
  propertyType,
}: {
  propertyName: string;
  propertyType: PropertyType;
}) {
  const t = useTranslations("propertyAction");
  const enquiry = useEnquiryForm(propertyType === "hotel" ? "hotel" : "apartment");
  const received = !!enquiry.receipt;
  const idPrefix = `property-enquiry-${propertyType}`;

  return (
    <form
      aria-describedby={`${idPrefix}-status ${idPrefix}-notice`}
      aria-label={t("enquiryLabel", { propertyName })}
      className="mt-6"
      onSubmit={enquiry.onSubmit}
      aria-busy={enquiry.busy}
    >
      <p
        className={enquiry.loading || (enquiry.enabled && !enquiry.feedback) ? "sr-only" : "border-brand border-l-2 pl-4 text-sm leading-6 text-[#333]"}
        id={`${idPrefix}-status`} role="status" aria-live="polite"
      >
        {enquiry.loading ? null : enquiry.enabled ? enquiry.feedback : t.rich("submissionUnavailable", {
          phone: (chunks) => (
            <a
              className="text-brand font-semibold underline"
              href="tel:+918899770770"
            >
              {chunks}
            </a>
          ),
        })}
      </p>

      <fieldset className="mt-6 space-y-5 border-0 p-0" disabled={enquiry.disabled}>
        <TextField
          autoComplete="name"
          id={`${idPrefix}-name`}
          label={t("fullName")}
          maxLength={100}
          name="fullName"
          required
        />
        <TextField
          autoComplete="email"
          id={`${idPrefix}-email`}
          label={t("emailAddress")}
          maxLength={254}
          name="email"
          required
          type="email"
        />
        <TextField
          autoComplete="tel"
          id={`${idPrefix}-phone`}
          inputMode="tel"
          label={t("phoneNumber")}
          maxLength={20}
          name="phone"
          pattern="[0-9+\(\) .\-]{7,20}"
          required
          type="tel"
        />

        {propertyType === "hotel" ? (
          <HotelStayFields idPrefix={idPrefix} key={received ? "received" : "editing"} received={received} />
        ) : (
          <ApartmentStayFields idPrefix={idPrefix} />
        )}

        <label className={labelClassName} htmlFor={`${idPrefix}-message`}>
          {t("message")}
          <textarea
            className={`${inputClassName} min-h-28 resize-y py-3`}
            id={`${idPrefix}-message`}
            maxLength={2000}
            name="message"
            required
          />
        </label>

        {enquiry.enabled ? <EnquiryHoneypot /> : null}
        <button
          className="bg-brand inline-flex h-12 disabled:cursor-not-allowed items-center justify-center rounded-full px-7 font-semibold text-white disabled:opacity-60"
          disabled={enquiry.disabled}
          type="submit"
        >
          {t("submitEnquiry")}
        </button>
      </fieldset>

      <EnquiryConfirmation reference={enquiry.receipt} />
      <p className="text-muted mt-4 text-xs leading-5" id={`${idPrefix}-notice`}>
        {t("enquiryDisclaimer")}
      </p>
    </form>
  );
}

function HotelStayFields({ idPrefix, received }: { idPrefix: string; received: boolean }) {
  const t = useTranslations("propertyAction");

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <TextField
          id={`${idPrefix}-check-in`}
          label={t("checkInDate")}
          name="checkIn"
          required
          type="date"
        />
        <TextField
          id={`${idPrefix}-check-out`}
          label={t("checkOutDate")}
          name="checkOut"
          required
          type="date"
        />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <TextField
          defaultValue={received ? undefined : 1}
          id={`${idPrefix}-adults`}
          label={t("adults")}
          min={1}
          max={100}
          name="adults"
          required
          step={1}
          type="number"
        />
        <TextField
          defaultValue={received ? undefined : 0}
          id={`${idPrefix}-children`}
          label={t("children")}
          min={0}
          max={100}
          name="children"
          required
          step={1}
          type="number"
        />
      </div>
    </>
  );
}

function ApartmentStayFields({ idPrefix }: { idPrefix: string }) {
  const t = useTranslations("propertyAction");

  return (
    <>
      <TextField
        id={`${idPrefix}-move-in`}
        label={t("preferredMoveInDate")}
        name="moveIn"
        required
        type="date"
      />
      <label className={labelClassName} htmlFor={`${idPrefix}-duration`}>
        {t("expectedStayLength")}
        <select
          className={`${inputClassName} appearance-none`}
          defaultValue=""
          id={`${idPrefix}-duration`}
          name="duration"
          required
        >
          <option value="">{t("selectStayLength")}</option>
          {Array.from({ length: 12 }, (_, index) => {
            const months = index + 1;
            return (
              <option key={months} value={`${months}-month`}>
                {t("monthCount", { count: months })}
              </option>
            );
          })}
          <option value="12-plus-months">{t("twelvePlusMonths")}</option>
        </select>
      </label>
    </>
  );
}

function TextField({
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
      <input className={inputClassName} id={id} {...inputProps} />
    </label>
  );
}
