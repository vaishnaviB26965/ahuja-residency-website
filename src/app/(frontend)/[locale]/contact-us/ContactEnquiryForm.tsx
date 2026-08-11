const fieldClassName =
  "h-[50px] w-full cursor-not-allowed border border-[#dedede] bg-[#e8e8de] px-[15px] text-sm text-[#555] outline-none placeholder:text-[#555]";

export function ContactEnquiryForm() {
  return (
    <div className="w-full">
      <p
        className="mb-7 max-w-xl border-l-2 border-brand pl-4 text-sm leading-6 text-[#333]"
        id="contact-form-status"
      >
        Online submission is not connected in this preview. Please call{" "}
        <a className="text-brand underline" href="tel:+918899770770">
          +91 8899770770
        </a>{" "}
        for assistance.
      </p>

      <form aria-describedby="contact-form-status" aria-label="Contact enquiry">
        <fieldset className="m-0 border-0 p-0" disabled>
          <label className="sr-only" htmlFor="contact-full-name">
            Full Name
          </label>
          <input
            autoComplete="name"
            className={fieldClassName}
            id="contact-full-name"
            name="fullName"
            placeholder="Full Name"
          />

          <label className="sr-only" htmlFor="contact-email">
            Email ID
          </label>
          <input
            autoComplete="email"
            className={`${fieldClassName} mt-[30px]`}
            id="contact-email"
            name="email"
            placeholder="Email ID"
            type="email"
          />

          <label className="sr-only" htmlFor="contact-phone">
            Contact Number
          </label>
          <input
            autoComplete="tel"
            className={`${fieldClassName} mt-[30px]`}
            id="contact-phone"
            inputMode="tel"
            name="phone"
            placeholder="Contact Number"
            type="tel"
          />

          <label className="sr-only" htmlFor="contact-query-type">
            What is your query about?
          </label>
          <select
            className={`${fieldClassName} mt-[15px] appearance-none bg-[linear-gradient(45deg,transparent_50%,#555_50%),linear-gradient(135deg,#555_50%,transparent_50%)] bg-[position:calc(100%-20px)_22px,calc(100%-15px)_22px] bg-[size:5px_5px,5px_5px] bg-no-repeat text-[14.4px]`}
            defaultValue=""
            id="contact-query-type"
            name="queryType"
          >
            <option value="">What is Your Query About ?</option>
            <option value="hotels">Hotels</option>
            <option value="service-apartments">Service Apartments</option>
            <option value="banquets">Banquets</option>
            <option value="meeting-rooms">Meeting Rooms</option>
            <option value="others">Others</option>
          </select>

          <label className="sr-only" htmlFor="contact-query">
            Queries
          </label>
          <textarea
            className={`${fieldClassName} mt-[30px] h-[100px] resize-none py-[15px] text-[14.4px]`}
            id="contact-query"
            name="query"
            placeholder="Queries"
          />

          <button
            className="font-display mt-[75px] inline-flex h-[50px] min-w-[112px] cursor-not-allowed items-center justify-center rounded-full border-0 bg-brand/60 px-[30px] text-sm text-white uppercase"
            disabled
            type="button"
          >
            Submit
          </button>
        </fieldset>
      </form>
    </div>
  );
}
