import type { ContactContent } from "@/content/contact";
import type { SiteDesign } from "@/design-review";

const fieldClassName =
  "h-[50px] w-full cursor-not-allowed border border-[#dedede] bg-[#e8e8de] px-[15px] text-sm text-[#555] outline-none placeholder:text-[#555]";

export function ContactEnquiryForm({
  content,
  design,
}: {
  content: ContactContent["form"];
  design?: SiteDesign;
}) {
  const usesNewDesign = design === "new";
  const inputClassName = usesNewDesign
    ? "h-[50px] w-full cursor-not-allowed border border-rule bg-transparent px-[15px] text-sm text-copy outline-none placeholder:text-muted"
    : fieldClassName;

  return (
    <div className="w-full">
      <p
        className="mb-7 max-w-xl border-l-2 border-brand pl-4 text-sm leading-6 text-[#333]"
        id="contact-form-status"
      >
        {content.statusBeforePhone}{" "}
        <a className="text-brand underline" href={`tel:${content.phone}`}>
          {content.phoneDisplay}
        </a>{" "}
        {content.statusAfterPhone}
      </p>

      <form
        aria-describedby="contact-form-status"
        aria-label={content.ariaLabel}
      >
        <fieldset className="m-0 border-0 p-0" disabled>
          <label className="sr-only" htmlFor="contact-full-name">
            {content.fullNameLabel}
          </label>
          <input
            autoComplete="name"
            className={inputClassName}
            id="contact-full-name"
            name="fullName"
            placeholder={content.fullNamePlaceholder}
          />

          <label className="sr-only" htmlFor="contact-email">
            {content.emailLabel}
          </label>
          <input
            autoComplete="email"
            className={`${inputClassName} mt-[30px]`}
            id="contact-email"
            name="email"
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
            name="phone"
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
            name="queryType"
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
            name="query"
            placeholder={content.queryPlaceholder}
          />

          <button
            className={`font-display mt-[75px] inline-flex h-[50px] min-w-[112px] cursor-not-allowed items-center justify-center border-0 bg-brand/60 px-[30px] text-sm text-white uppercase ${usesNewDesign ? "rounded-none" : "rounded-full"}`}
            disabled
            type="button"
          >
            {content.submitLabel}
          </button>
        </fieldset>
      </form>
    </div>
  );
}
