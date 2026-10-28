"use client";

import { useEnquiryForm, EnquiryHoneypot } from "@/enquiries/use-enquiry-form";
import type { ContactContent } from "@/content/contact";
import type { SiteDesign } from "@/design-review";

const fieldClassName =
  "h-[50px] w-full disabled:cursor-not-allowed border border-[#dedede] bg-[#e8e8de] px-[15px] text-sm text-[#555] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand placeholder:text-[#555]";

export function ContactEnquiryForm({
  content,
  design,
}: {
  content: ContactContent["form"];
  design?: SiteDesign;
}) {
  const enquiry = useEnquiryForm("contact");
  const usesNewDesign = design === "new";
  const inputClassName = usesNewDesign
    ? "h-[50px] w-full disabled:cursor-not-allowed border border-rule bg-transparent px-[15px] text-sm text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand placeholder:text-muted"
    : fieldClassName;

  return (
    <div className="w-full">
      <p
        className={enquiry.loading || (enquiry.enabled && !enquiry.feedback) ? "sr-only" : "mb-7 max-w-xl border-l-2 border-brand pl-4 text-sm leading-6 text-[#333]"}
        id="contact-form-status" role="status" aria-live="polite"
      >
        {enquiry.loading ? null : enquiry.enabled ? enquiry.feedback : <>{content.statusBeforePhone}{" "}
        <a className="text-brand underline" href={`tel:${content.phone}`}>
          {content.phoneDisplay}
        </a>{" "}
        {content.statusAfterPhone}</>}
      </p>

      <form
        aria-describedby="contact-form-status"
        aria-label={content.ariaLabel}
        aria-busy={enquiry.busy}
        onSubmit={enquiry.onSubmit}
      >
        <fieldset className="m-0 border-0 p-0" disabled={enquiry.disabled}>
          <label className="sr-only" htmlFor="contact-full-name">
            {content.fullNameLabel}
          </label>
          <input
            autoComplete="name"
            className={inputClassName}
            id="contact-full-name"
            name="fullName" required maxLength={100}
            placeholder={content.fullNamePlaceholder}
          />

          <label className="sr-only" htmlFor="contact-email">
            {content.emailLabel}
          </label>
          <input
            autoComplete="email"
            className={`${inputClassName} mt-[30px]`}
            id="contact-email"
            name="email" required maxLength={254}
            placeholder={content.emailPlaceholder}
            type="email"
          />

          <label className="sr-only" htmlFor="contact-phone">
            {content.phoneLabel}
          </label>
          <input
            autoComplete="tel"
            className={`${inputClassName} mt-[30px]`}
            id="contact-phone"
            inputMode="tel"
            name="phone" required maxLength={20} pattern="[0-9+\(\) .\-]{7,20}"
            placeholder={content.phonePlaceholder}
            type="tel"
          />

          <label className="sr-only" htmlFor="contact-query-type">
            {content.queryTypeLabel}
          </label>
          <select
            className={`${inputClassName} mt-[15px] appearance-none bg-[linear-gradient(45deg,transparent_50%,#555_50%),linear-gradient(135deg,#555_50%,transparent_50%)] bg-[position:calc(100%-20px)_22px,calc(100%-15px)_22px] bg-[size:5px_5px,5px_5px] bg-no-repeat text-[14.4px]`}
            defaultValue=""
            id="contact-query-type"
            name="queryType" required
          >
            <option value="">{content.queryTypePlaceholder}</option>
            {content.queryTypeOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="contact-query">
            {content.queryLabel}
          </label>
          <textarea
            className={`${inputClassName} mt-[30px] h-[100px] resize-none py-[15px] text-[14.4px]`}
            id="contact-query"
            name="query" maxLength={2000}
            placeholder={content.queryPlaceholder}
          />

          {enquiry.enabled ? <EnquiryHoneypot /> : null}
          <button
            className={`font-display mt-[75px] inline-flex h-[50px] min-w-[112px] disabled:cursor-not-allowed items-center justify-center border-0 bg-brand disabled:opacity-60 px-[30px] text-sm text-white uppercase ${usesNewDesign ? "rounded-none" : "rounded-full"}`}
            disabled={enquiry.disabled}
            type="submit"
          >
            {content.submitLabel}
          </button>
        </fieldset>
      </form>
    </div>
  );
}
