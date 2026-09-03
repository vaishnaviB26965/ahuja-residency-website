import type { ManagedHousingContent } from "@/content/managed-housing";

export function ManagedHousingEnquiryForm({
  content,
}: {
  content: ManagedHousingContent["form"];
}) {
  return (
    <div className="managed-housing-new-form-wrap">
      <p id="managed-housing-form-status">
        {content.statusBeforePhone}{" "}
        <a href={`tel:${content.phone}`}>{content.phoneDisplay}</a>{" "}
        {content.statusAfterPhone}
      </p>
      <form
        aria-describedby="managed-housing-form-status"
        aria-label={content.ariaLabel}
      >
        <fieldset disabled>
          <label
            className="managed-housing-new-field"
            htmlFor="managed-housing-full-name"
          >
            <span>{content.fullNameLabel}</span>
            <input
              autoComplete="name"
              id="managed-housing-full-name"
              name="full-name"
              placeholder={content.fullNamePlaceholder}
              type="text"
            />
          </label>
          <label
            className="managed-housing-new-field"
            htmlFor="managed-housing-email"
          >
            <span>{content.emailLabel}</span>
            <input
              autoComplete="email"
              id="managed-housing-email"
              name="email-id"
              placeholder={content.emailPlaceholder}
              type="email"
            />
          </label>
          <label
            className="managed-housing-new-field"
            htmlFor="managed-housing-phone"
          >
            <span>{content.phoneLabel}</span>
            <input
              autoComplete="tel"
              id="managed-housing-phone"
              name="phone"
              placeholder={content.phonePlaceholder}
              type="tel"
            />
          </label>
          <label className="managed-housing-new-field">
            <span>{content.servicesLabel}</span>
            <select defaultValue="" name="services">
              <option value="">{content.servicesPlaceholder}</option>
              {content.serviceOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="managed-housing-new-field managed-housing-new-message">
            <span>{content.messageLabel}</span>
            <textarea
              name="message"
              placeholder={content.messagePlaceholder}
              rows={3}
            />
          </label>
          <button disabled type="button">
            {content.submitLabel}
          </button>
        </fieldset>
      </form>
    </div>
  );
}
