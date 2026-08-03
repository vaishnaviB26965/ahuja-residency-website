import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "../_components/ContactCta";
import { ContactEnquiryForm } from "./ContactEnquiryForm";
import {
  corporateOfficeImage,
  eventContacts,
  hotelContacts,
  serviceApartmentContacts,
  type ContactCard,
} from "./data";

export const metadata: Metadata = {
  title: "Contact Us - Ahuja Residences",
};

export default function ContactUsPage() {
  return (
    <main id="main-content">
      <section className="relative min-h-[475px] bg-[#e3e7af] px-10 py-[30px] text-center nav:min-h-[490px] nav:bg-[linear-gradient(180deg,#124675_0,#809ca0_12%,#e3e7af_30%)] nav:px-[50px] nav:pt-[172px] nav:pb-20 nav:text-left">
        <div className="mx-auto max-w-[1340px]">
          <h1 className="font-display text-[30px] leading-none font-normal text-brand capitalize sm:text-[34px] nav:text-[40px]">
            Have a Question? Let’s Talk.
          </h1>
          <p className="mt-11 text-base leading-7 text-black nav:mt-5">
            Call or email us – we&apos;re happy to help, anytime.
          </p>
          <div className="mt-7 flex flex-col gap-7 nav:mt-6 nav:grid nav:max-w-[790px] nav:grid-cols-2 nav:gap-12">
            <a
              className="font-display flex items-center gap-4 text-[22px] leading-tight text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-[27px]"
              href="tel:+918899770770"
            >
              <PhoneIcon />
              <span>+91 8899770770</span>
            </a>
            <a
              className="font-display flex items-center gap-4 text-[22px] leading-tight text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-[27px]"
              href="mailto:info@ahujaresidency.com"
            >
              <EnvelopeIcon />
              <span>info@ahujaresidency.com</span>
            </a>
          </div>
        </div>
      </section>

      <div className="space-y-[90px] px-5 pt-[35px] pb-[60px] sm:px-8 nav:space-y-[85px] nav:px-[50px] nav:pt-[60px]">
        <ContactDirectory
          contacts={serviceApartmentContacts}
          subtitle="Contact the reception directly – we’re always here to help."
          title="Looking for Service Apartments?"
        />

        <ContactDirectory
          contacts={hotelContacts}
          note={
            <a className="hover:underline" href="tel:+918899770770">
              Central reservation number: +91 8899770770
            </a>
          }
          subtitle="Get in touch with the reception for anything you need."
          title="Hotel-Specific Questions?"
        />

        <ContactDirectory
          contacts={eventContacts}
          note={
            <span className="flex flex-col gap-3">
              <span>Contact the reception directly:</span>
              <a
                className="inline-flex items-center gap-3 hover:underline"
                href="tel:+919311751847"
              >
                <PhoneIcon compact /> +91 9311751847
              </a>
              <a
                className="inline-flex items-center gap-3 hover:underline"
                href="tel:+919773796460"
              >
                <PhoneIcon compact /> +91 9773796460
              </a>
            </span>
          }
          subtitle="Connect with the banquet team to discuss your vision."
          title="Planning an Event?"
        />

        <section
          aria-label="Corporate office and enquiry form"
          className="mx-auto grid max-w-[1340px] gap-10 nav:grid-cols-[1fr_.94fr] nav:gap-5"
        >
          <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden px-6 py-12 text-center text-white">
            <Image
              alt="Ahuja Residency corporate office"
              className="object-cover"
              fill
              sizes="(min-width: 960px) 50vw, calc(100vw - 40px)"
              src={corporateOfficeImage}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
            <address className="relative max-w-[600px] text-xl leading-[1.65] not-italic sm:text-2xl">
              <a
                className="font-display block text-[28px] hover:underline sm:text-[32px]"
                href="mailto:info@ahujaresidency.com"
              >
                AHUJA RESIDENCY Pvt. Ltd.
              </a>
              <span className="mt-7 block">
                302A-304, Emaar MGF Palm Springs Plaza Golf Course Road,
                <br />
                Sector 54, Gurugram – 122002
              </span>
              <span className="mt-1 block">+91-124-717746</span>
            </address>
          </div>
          <div className="py-2 nav:px-0 nav:py-[35px]">
            <ContactEnquiryForm />
          </div>
        </section>
      </div>

      <ContactCta
        description="Whether you’re planning a business trip, a long-term stay, or an event with us, we’re here to make it effortless. From bookings to personalized support—expect clarity, comfort, and complete care at every step."
        expertLabel="Need help? Talk to an Expert"
        title="Let Us Take the Hassle Out"
      />
    </main>
  );
}

function ContactDirectory({
  contacts,
  note,
  subtitle,
  title,
}: {
  contacts: readonly ContactCard[];
  note?: React.ReactNode;
  subtitle: string;
  title: string;
}) {
  return (
    <section className="mx-auto max-w-[1340px] text-center nav:text-left">
      <h2 className="font-display text-[30px] leading-none font-normal text-brand capitalize nav:text-[40px]">
        {title}
      </h2>
      <p className="font-display mt-10 text-[20px] leading-none text-brand capitalize nav:mt-5 nav:text-[25px]">
        {subtitle}
      </p>
      {note ? (
        <div className="font-display mt-5 text-[22px] leading-[1.4] text-brand capitalize nav:text-[24px]">
          {note}
        </div>
      ) : null}
      <div className="mt-12 grid gap-y-5 nav:mt-[51px] nav:auto-rows-[70px] nav:grid-cols-3 nav:gap-x-0 nav:gap-y-10">
        {contacts.map((contact) => {
          const href =
            contact.kind === "phone" ? `tel:${contact.phone}` : contact.href;

          return (
            <article key={contact.label}>
              <Link
                className="flex flex-col items-center gap-5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand nav:min-h-[70px] nav:flex-row nav:items-start nav:gap-8 nav:px-[10px] nav:text-left"
                href={href}
              >
                <span className="relative block h-[60px] w-[120px] shrink-0 self-start overflow-hidden rounded-md nav:self-auto">
                  <Image
                    alt=""
                    className="object-cover"
                    fill
                    sizes="120px"
                    src={contact.image}
                  />
                </span>
                <div className="w-full nav:w-auto nav:pt-[7px]">
                  <h3 className="font-display text-[26px] leading-[1.2] font-normal text-brand capitalize nav:text-[26.24px]">
                    {contact.label}
                  </h3>
                  {contact.kind === "phone" ? (
                    <p className="text-base leading-[1.7] text-black">
                      {contact.contactName}: {formatIndianPhone(contact.phone)}
                    </p>
                  ) : null}
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function formatIndianPhone(phone: string) {
  return phone.startsWith("+91") ? phone.slice(3) : phone;
}

function PhoneIcon({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={compact ? "h-8 w-8 shrink-0" : "h-10 w-10 shrink-0 text-black"}
      fill="none"
      viewBox="0 0 40 40"
    >
      <path
        d="M10 5h7l3 9-5 3c3 6 5 8 10 10l3-5 8 3v7c0 2-2 4-5 4C17 36 5 23 5 10c0-3 2-5 5-5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-10 w-10 shrink-0 text-black"
      fill="none"
      viewBox="0 0 40 40"
    >
      <rect height="25" rx="2" stroke="currentColor" strokeWidth="3" width="34" x="3" y="8" />
      <path d="m5 11 15 12 15-12" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
    </svg>
  );
}
