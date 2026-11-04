"use client";

import { useEnquiryForm, EnquiryHoneypot } from "@/enquiries/use-enquiry-form";
import { EnquiryConfirmation } from "@/enquiries/EnquiryConfirmation";
import type { ReactNode } from "react";

const fieldClassName =
  "h-[50px] w-full border border-[#dedede] bg-[#e8e8de] px-[15px] text-sm text-[#333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand transition-colors placeholder:text-[#333] focus:border-brand focus:ring-1 focus:ring-brand";

export type ServiceEnquiryContent = {
  apartment: string;
  ariaLabel: string;
  emailLabel: string;
  emailPlaceholder: string;
  fullName: string;
  hotel: string;
  message: string;
  phone: string;
  routingNotice: ReactNode;
  service: string;
  services: string;
  submit: string;
  suites: string;
};

export function ServiceEnquiryForm({
  compact = false,
  kind,
  content,
}: {
  compact?: boolean;
  kind: "managed-housing" | "partner";
  content: ServiceEnquiryContent;
}) {
  const enquiry = useEnquiryForm(kind);
  return (
    <form
      aria-label={content.ariaLabel}
      aria-busy={enquiry.busy}
      onSubmit={enquiry.onSubmit}
      aria-describedby="service-enquiry-status"
      className={`w-full text-left ${
        compact
          ? "pt-9 nav:px-[10px] nav:pt-[25px]"
          : "pt-[15px]"
      }`}
    >
      <p
        className={enquiry.loading || (enquiry.enabled && !enquiry.feedback) ? "sr-only" : "mb-5 max-w-xl border-l-2 border-brand pl-4 text-sm leading-6 text-[#333]"}
        id="service-enquiry-status" role="status" aria-live="polite"
      >
        {enquiry.loading ? null : enquiry.enabled ? enquiry.feedback : content.routingNotice}
      </p>
      <fieldset className="m-0 min-w-0 border-0 p-0" disabled={enquiry.disabled}>
        <label className="sr-only" htmlFor="service-full-name">
          {content.fullName}
        </label>
        <input
          autoComplete="name"
          className={fieldClassName}
          id="service-full-name"
          name="fullName" maxLength={100}
          placeholder={content.fullName}
          required
        />

        <label className="sr-only" htmlFor="service-email">
          {content.emailLabel}
        </label>
        <input
          autoComplete="email"
          className={`${fieldClassName} mt-[30px]`}
          id="service-email"
          name="email" maxLength={254}
          placeholder={content.emailPlaceholder}
          required
          type="email"
        />

        <label className="sr-only" htmlFor="service-phone">
          {content.phone}
        </label>
        <input
          autoComplete="tel"
          className={`${fieldClassName} mt-[30px]`}
          id="service-phone"
          inputMode="tel"
          name="phone" maxLength={20}
          pattern="[0-9+\(\) .\-]{7,20}"
          placeholder={content.phone}
          required
          type="tel"
        />

        <label className="sr-only" htmlFor="service-type">
          {content.service}
        </label>
        <select
          className={`${fieldClassName} mt-[15px] appearance-none bg-[linear-gradient(45deg,transparent_50%,#003970_50%),linear-gradient(135deg,#003970_50%,transparent_50%)] bg-[position:calc(100%-20px)_22px,calc(100%-15px)_22px] bg-[size:5px_5px,5px_5px] bg-no-repeat`}
          defaultValue=""
          id="service-type"
          name="service"
          required
        >
          <option disabled value="">
            {content.services}
          </option>
          <option value="hotel">{content.hotel}</option>
          <option value="suites">{content.suites}</option>
          <option value="apartment">{content.apartment}</option>
        </select>

        <label className="sr-only" htmlFor="service-message">
          {content.message}
        </label>
        <textarea
          className={`${fieldClassName} mt-[30px] h-[100px] resize-y py-0 leading-[50px]`}
          id="service-message"
          name="message"
          maxLength={2000}
          placeholder={content.message}
        />

        {enquiry.enabled ? <EnquiryHoneypot /> : null}
        <button
          className="font-display mt-[21px] inline-flex h-[50px] w-[112px] disabled:cursor-not-allowed items-center justify-center rounded-full bg-brand disabled:opacity-60 px-[30px] text-sm text-white uppercase"
          disabled={enquiry.disabled}
          type="submit"
        >
          {content.submit}
        </button>
      </fieldset>
      <EnquiryConfirmation reference={enquiry.receipt} />
    </form>
  );
}
