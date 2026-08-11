"use client";

import { useState } from "react";

const fieldClassName =
  "h-[50px] w-full border border-[#dedede] bg-[#e8e8de] px-[15px] text-sm text-[#333] outline-none transition-colors placeholder:text-[#333] focus:border-brand focus:ring-1 focus:ring-brand";

export function ServiceEnquiryForm({ compact = false }: { compact?: boolean }) {
  const [showRoutingNotice, setShowRoutingNotice] = useState(false);

  return (
    <form
      aria-label="Service enquiry"
      className={`w-full text-left ${
        compact
          ? "pt-9 nav:px-[10px] nav:pt-[25px]"
          : "pt-[15px]"
      }`}
      onSubmit={(event) => {
        event.preventDefault();
        setShowRoutingNotice(true);
      }}
      onInput={() => setShowRoutingNotice(false)}
    >
      <label className="sr-only" htmlFor="service-full-name">
        Full Name
      </label>
      <input
        autoComplete="name"
        className={fieldClassName}
        id="service-full-name"
        name="fullName"
        placeholder="Full Name"
        required
      />

      <label className="sr-only" htmlFor="service-email">
        Email
      </label>
      <input
        autoComplete="email"
        className={`${fieldClassName} mt-[30px]`}
        id="service-email"
        name="email"
        placeholder="Email ID"
        required
        type="email"
      />

      <label className="sr-only" htmlFor="service-phone">
        Contact Number
      </label>
      <input
        autoComplete="tel"
        className={`${fieldClassName} mt-[30px]`}
        id="service-phone"
        inputMode="tel"
        name="phone"
        pattern="[0-9+\(\) .\-]{7,20}"
        placeholder="Contact Number"
        required
        type="tel"
      />

      <label className="sr-only" htmlFor="service-type">
        Service
      </label>
      <select
        className={`${fieldClassName} mt-[15px] appearance-none bg-[linear-gradient(45deg,transparent_50%,#003970_50%),linear-gradient(135deg,#003970_50%,transparent_50%)] bg-[position:calc(100%-20px)_22px,calc(100%-15px)_22px] bg-[size:5px_5px,5px_5px] bg-no-repeat`}
        defaultValue=""
        id="service-type"
        name="service"
        required
      >
        <option disabled value="">
          Services
        </option>
        <option value="hotel">Hotel</option>
        <option value="suites">Suites</option>
        <option value="apartment">Apartment</option>
      </select>

      <label className="sr-only" htmlFor="service-message">
        Message
      </label>
      <textarea
        className={`${fieldClassName} mt-[30px] h-[100px] resize-y py-0 leading-[50px]`}
        id="service-message"
        name="message"
        placeholder="Message"
        required
      />

      <button
        className="font-display mt-[21px] inline-flex h-[50px] w-[112px] items-center justify-center rounded-full bg-brand px-[30px] text-sm text-white uppercase transition-colors hover:bg-[#4cbcdc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        type="submit"
      >
        Submit
      </button>

      {showRoutingNotice ? (
        <p
          className="mt-5 max-w-xl border-l-2 border-brand pl-4 text-sm leading-6 text-[#333]"
          role="status"
        >
          Online submission is not connected yet, so no details were sent. Please
          call <a className="text-brand underline" href="tel:+918899770770">+91 8899770770</a>.
        </p>
      ) : null}
    </form>
  );
}
