import type { PropertyType } from "../../_data/propertyContent";

const inputClassName =
  "mt-2 h-12 w-full cursor-not-allowed border border-[#d9d9d9] bg-[#f4f4ef] px-4 text-base text-[#555] disabled:opacity-100";

const labelClassName = "block text-sm font-semibold text-[#242424]";

export function PropertyEnquiryForm({
  propertyName,
  propertyType,
}: {
  propertyName: string;
  propertyType: PropertyType;
}) {
  const idPrefix = `property-enquiry-${propertyType}`;

  return (
    <form
      aria-describedby={`${idPrefix}-status ${idPrefix}-notice`}
      aria-label={`Enquiry for ${propertyName}`}
      className="mt-6"
    >
      <p
        className="border-brand border-l-2 pl-4 text-sm leading-6 text-[#333]"
        id={`${idPrefix}-status`}
      >
        Preview only—details are not sent or saved. Call{" "}
        <a className="text-brand font-semibold underline" href="tel:+918899770770">
          +91 8899770770
        </a>{" "}
        for help.
      </p>

      <fieldset className="mt-6 space-y-5 border-0 p-0" disabled>
        <TextField
          autoComplete="name"
          id={`${idPrefix}-name`}
          label="Full name"
          maxLength={100}
          name="fullName"
          required
        />
        <TextField
          autoComplete="email"
          id={`${idPrefix}-email`}
          label="Email address"
          maxLength={254}
          name="email"
          required
          type="email"
        />
        <TextField
          autoComplete="tel"
          id={`${idPrefix}-phone`}
          inputMode="tel"
          label="Phone number"
          maxLength={20}
          name="phone"
          pattern="[0-9+() .-]{7,20}"
          required
          type="tel"
        />

        {propertyType === "hotel" ? (
          <HotelStayFields idPrefix={idPrefix} />
        ) : (
          <ApartmentStayFields idPrefix={idPrefix} />
        )}

        <label className={labelClassName} htmlFor={`${idPrefix}-message`}>
          Message
          <textarea
            className={`${inputClassName} min-h-28 resize-y py-3`}
            id={`${idPrefix}-message`}
            maxLength={2000}
            name="message"
            required
          />
        </label>

        <button
          className="bg-brand inline-flex h-12 cursor-not-allowed items-center justify-center rounded-full px-7 font-semibold text-white opacity-60"
          disabled
          type="submit"
        >
          Submit enquiry
        </button>
      </fieldset>

      <p className="text-muted mt-4 text-xs leading-5" id={`${idPrefix}-notice`}>
        An enquiry does not reserve a stay or guarantee price or availability.
      </p>
    </form>
  );
}

function HotelStayFields({ idPrefix }: { idPrefix: string }) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <TextField
          id={`${idPrefix}-check-in`}
          label="Check-in date"
          name="checkIn"
          required
          type="date"
        />
        <TextField
          id={`${idPrefix}-check-out`}
          label="Check-out date"
          name="checkOut"
          required
          type="date"
        />
      </div>
      <div className="grid grid-cols-2 gap-5">
        <TextField
          defaultValue={1}
          id={`${idPrefix}-adults`}
          label="Adults"
          min={1}
          name="adults"
          required
          step={1}
          type="number"
        />
        <TextField
          defaultValue={0}
          id={`${idPrefix}-children`}
          label="Children"
          min={0}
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
  return (
    <>
      <TextField
        id={`${idPrefix}-move-in`}
        label="Preferred move-in date"
        name="moveIn"
        required
        type="date"
      />
      <label className={labelClassName} htmlFor={`${idPrefix}-duration`}>
        Expected stay length
        <select
          className={`${inputClassName} appearance-none`}
          defaultValue=""
          id={`${idPrefix}-duration`}
          name="duration"
          required
        >
          <option value="">Select stay length</option>
          {Array.from({ length: 12 }, (_, index) => {
            const months = index + 1;
            return (
              <option key={months} value={`${months}-month`}>
                {months} {months === 1 ? "month" : "months"}
              </option>
            );
          })}
          <option value="12-plus-months">12+ months</option>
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
