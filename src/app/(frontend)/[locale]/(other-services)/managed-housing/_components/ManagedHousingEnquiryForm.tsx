"use client";

import { useEnquiryForm, EnquiryHoneypot } from "@/enquiries/use-enquiry-form";
import { EnquiryConfirmation } from "@/enquiries/EnquiryConfirmation";
import type { ManagedHousingContent } from "@/content/managed-housing";
import type { ContactContent } from "@/content/contact";

export function ManagedHousingEnquiryForm({
  content,
  contactContent,
  contact,
}: {
  content: ManagedHousingContent["redesign"]["form"];
  contactContent: ManagedHousingContent["redesign"]["contact"];
  contact: ContactContent["hero"];
}) {
  const enquiry = useEnquiryForm("managed-housing", "company-housing-v1");
  return (
    <>
      <div className="managed-housing-new-contact-copy">
        <h2 id="managed-housing-new-contact-title">{contactContent.title}</h2>
        <p className={enquiry.loading || (enquiry.enabled && !enquiry.feedback) ? "sr-only" : undefined}
          id="managed-housing-form-status" role="status" aria-live="polite">
          {enquiry.loading ? null : enquiry.enabled ? enquiry.feedback : contactContent.description}
        </p>
        <div className="managed-housing-new-contact-actions">
          <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
      <form
        aria-describedby="managed-housing-form-status"
        aria-label={content.ariaLabel}
        className="managed-housing-new-form"
        onSubmit={enquiry.onSubmit}
        aria-busy={enquiry.busy}
      >
        <fieldset disabled={enquiry.disabled}>
          <div className="managed-housing-new-form-grid">
            <label className="managed-housing-new-field">
              <span>{content.companyLabel}</span>
              <input autoComplete="organization" name="company" required maxLength={150} type="text" />
            </label>
            <label className="managed-housing-new-field">
              <span>{content.nameLabel}</span>
              <input autoComplete="name" name="full-name" required maxLength={100} type="text" />
            </label>
            <label className="managed-housing-new-field">
              <span>{content.emailLabel}</span>
              <input autoComplete="email" name="email-id" required maxLength={254} placeholder={content.emailPlaceholder} type="email" />
            </label>
            <label className="managed-housing-new-field">
              <span>{content.phoneLabel}</span>
              <input autoComplete="tel" name="phone" maxLength={20} pattern="[0-9+\(\) .\-]{7,20}" placeholder={content.phonePlaceholder} type="tel" />
            </label>
            <label className="managed-housing-new-field">
              <span>{content.cityLabel}</span>
              <select defaultValue="" name="city" required>
                <option value="">{content.cityPlaceholder}</option>
                {content.cities.map((city) => <option key={city.id} value={city.id}>{city.label}</option>)}
              </select>
            </label>
            <label className="managed-housing-new-field">
              <span>{content.areaLabel}</span>
              <input name="area" maxLength={150} placeholder={content.areaPlaceholder} type="text" />
            </label>
            <label className="managed-housing-new-field">
              <span>{content.startLabel}</span>
              <input name="start" required type="date" />
            </label>
            <label className="managed-housing-new-field">
              <span>{content.durationLabel}</span>
              <select defaultValue="" name="duration" required>
                <option value="">{content.durationPlaceholder}</option>
                {content.durations.map((duration) => <option key={duration.id} value={duration.id}>{duration.label}</option>)}
              </select>
            </label>
            <label className="managed-housing-new-field">
              <span>{content.residentsLabel}</span>
              <input min="1" name="residents" required max={1000} step={1} type="number" />
            </label>
            <label className="managed-housing-new-field">
              <span>{content.unitsLabel}</span>
              <input min="1" name="units" required max={1000} step={1} type="number" />
            </label>
          </div>
          <label className="managed-housing-new-field managed-housing-new-message">
            <span>{content.messageLabel}</span>
            <textarea name="message" maxLength={2000} placeholder={content.messagePlaceholder} rows={3} />
          </label>
          {enquiry.enabled ? <EnquiryHoneypot /> : null}
          <div className="managed-housing-new-submit">
            <button disabled={enquiry.disabled} type="submit">{content.submitLabel}</button>
          </div>
        </fieldset>
        <EnquiryConfirmation reference={enquiry.receipt} />
      </form>
    </>
  );
}
