import type { ManagedHousingContent } from "@/content/managed-housing";

export function ManagedHousingEnquiryForm({
  content,
}: {
  content: ManagedHousingContent["redesign"]["form"];
}) {
  return (
    <form
      aria-describedby="managed-housing-form-status"
      aria-label={content.ariaLabel}
      className="managed-housing-new-form"
    >
      <fieldset disabled>
        <div className="managed-housing-new-form-grid">
          <label className="managed-housing-new-field">
            <span>{content.companyLabel}</span>
            <input autoComplete="organization" name="company" type="text" />
          </label>
          <label className="managed-housing-new-field">
            <span>{content.nameLabel}</span>
            <input autoComplete="name" name="full-name" type="text" />
          </label>
          <label className="managed-housing-new-field">
            <span>{content.emailLabel}</span>
            <input autoComplete="email" name="email-id" placeholder={content.emailPlaceholder} type="email" />
          </label>
          <label className="managed-housing-new-field">
            <span>{content.phoneLabel}</span>
            <input autoComplete="tel" name="phone" placeholder={content.phonePlaceholder} type="tel" />
          </label>
          <label className="managed-housing-new-field">
            <span>{content.cityLabel}</span>
            <select defaultValue="" name="city">
              <option value="">{content.cityPlaceholder}</option>
              {content.cities.map((city) => <option key={city.id} value={city.id}>{city.label}</option>)}
            </select>
          </label>
          <label className="managed-housing-new-field">
            <span>{content.areaLabel}</span>
            <input name="area" placeholder={content.areaPlaceholder} type="text" />
          </label>
          <label className="managed-housing-new-field">
            <span>{content.startLabel}</span>
            <input name="start" type="date" />
          </label>
          <label className="managed-housing-new-field">
            <span>{content.durationLabel}</span>
            <select defaultValue="" name="duration">
              <option value="">{content.durationPlaceholder}</option>
              {content.durations.map((duration) => <option key={duration.id} value={duration.id}>{duration.label}</option>)}
            </select>
          </label>
          <label className="managed-housing-new-field">
            <span>{content.residentsLabel}</span>
            <input min="1" name="residents" type="number" />
          </label>
          <label className="managed-housing-new-field">
            <span>{content.unitsLabel}</span>
            <input min="1" name="units" type="number" />
          </label>
        </div>
        <label className="managed-housing-new-field managed-housing-new-message">
          <span>{content.messageLabel}</span>
          <textarea name="message" placeholder={content.messagePlaceholder} rows={3} />
        </label>
        <div className="managed-housing-new-submit">
          <button disabled type="button">{content.submitLabel}</button>
          <p>{content.status}</p>
        </div>
      </fieldset>
    </form>
  );
}
