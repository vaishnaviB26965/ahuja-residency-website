"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { EnquiryConfirmation } from "./EnquiryConfirmation";
import { EnquiryHoneypot, useEnquiryForm } from "./use-enquiry-form";

export function VenueEnquiryForm({ venues, banquetOnly = false, initialVenueKey = "" }: {
  venues: readonly { key: string; label: string }[];
  banquetOnly?: boolean;
  initialVenueKey?: string;
}) {
  const t = useTranslations("enquiryUi");
  const [kind, setKind] = useState<"restaurant" | "banquet">(banquetOnly ? "banquet" : "restaurant");
  const [venueKey, setVenueKey] = useState(venues.some(v => v.key === initialVenueKey) ? initialVenueKey : "");
  const enquiry = useEnquiryForm(kind);
  if (!venues.length) return null;
  return (
    <section aria-labelledby="venue-enquiry-title" className="venue-enquiry" id="venue-enquiry">
      <div>
        <h2 id="venue-enquiry-title">{t(banquetOnly ? "proposalTitle" : "diningTitle")}</h2>
        <p>{t("disclaimer")}</p>
        <form aria-label={t(banquetOnly ? "proposalTitle" : "diningTitle")} aria-busy={enquiry.busy}
          aria-describedby="venue-enquiry-status" onReset={() => setVenueKey("")} onSubmit={enquiry.onSubmit}>
          <p className={enquiry.loading || (enquiry.enabled && !enquiry.feedback) ? "sr-only" : undefined}
            id="venue-enquiry-status" role="status" aria-live="polite">
            {enquiry.loading ? null : enquiry.enabled ? enquiry.feedback : t("unavailable")}
          </p>
          <fieldset disabled={enquiry.disabled}>
            <div className="venue-enquiry-grid">
              <label>{t("fullName")}<input autoComplete="name" maxLength={100} name="fullName" required /></label>
              <label>{t("email")}<input autoComplete="email" maxLength={254} name="email" required type="email" /></label>
              <label>{t("phone")}<input autoComplete="tel" inputMode="tel" maxLength={20} name="phone" pattern="[0-9+\(\) .\-]{7,20}" required type="tel" /></label>
              {!banquetOnly ? <label>{t("enquiryType")}
                <select onChange={event => setKind(event.target.value as "restaurant" | "banquet")} value={kind}>
                  <option value="restaurant">{t("dining")}</option><option value="banquet">{t("event")}</option>
                </select>
              </label> : null}
              <label>{t("venue")}<select name="venueKey" onChange={event => setVenueKey(event.target.value)} required value={venueKey}>
                <option value="">{t("selectVenue")}</option>
                {venues.map(venue => <option key={venue.key} value={venue.key}>{venue.label}</option>)}
              </select></label>
              <label>{t(kind === "restaurant" ? "diningDate" : "eventDate")}<input name={kind === "restaurant" ? "bookingDate" : "eventDate"} required type="date" /></label>
              {kind === "banquet" ? <>
                <input name="location" type="hidden" value={venueKey} />
                <label>{t("attendees")}<input max={1000} min={1} name="attendees" required step={1} type="number" /></label>
                <label>{t("eventType")}<select defaultValue="" name="eventType" required>
                  <option value="">{t("selectEventType")}</option>
                  {(["Wedding", "Corporate", "Christmas Party", "New Year Party", "Others"] as const).map(type => <option key={type} value={type}>{t(`eventTypes.${type}`)}</option>)}
                </select></label>
              </> : null}
            </div>
            <label className="venue-enquiry-message">{t("message")}<textarea maxLength={2000} name={kind === "restaurant" ? "query" : "details"} rows={4} /></label>
            {enquiry.enabled ? <EnquiryHoneypot /> : null}
            <button disabled={enquiry.disabled} type="submit">{t("submit")}</button>
          </fieldset>
          <EnquiryConfirmation reference={enquiry.receipt} />
        </form>
      </div>
    </section>
  );
}
