import Image from "next/image";
import Link from "next/link";
import { primaryLinkClassName } from "./linkStyles";
import { SectionHeading } from "./SectionHeading";

export function StayContact() {
  return (
    <section
      aria-labelledby="contact-stay-title"
      className="relative isolate overflow-hidden px-5 pt-5 sm:px-8 lg:pt-[120px]"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="-z-10 object-cover"
        fill
        sizes="100vw"
        src="https://ahujaresidences.com/wp-content/uploads/2025/03/74871-1.png"
      />
      <div className="content-scroll-reveal relative mx-auto grid max-w-[1320px] overflow-hidden lg:grid-cols-[35%_65%]">
        <div className="relative min-h-64 lg:min-h-[500px]">
          <Image
            alt="Ahuja Residences courtyard seating"
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 35vw, calc(100vw - 40px)"
            src="https://ahujaresidences.com/wp-content/uploads/2025/03/75513.jpg.jpeg"
          />
        </div>
        <div className="bg-surface flex flex-col justify-center px-5 py-10 sm:px-10 lg:p-12">
          <SectionHeading
            align="left"
            id="contact-stay-title"
            overline="Contact Us"
            title="Let’s Make Your Next Stay Effortless"
          />
          <p className="mt-6 max-w-3xl text-base leading-7 text-black">
            Whether you’re planning a business trip, looking for long-stay
            solutions, or exploring our serviced residences, our team is here to
            help. From booking the right room to guiding you through extended
            stays or customized housing, we ensure clarity at every step.
          </p>
          <div className="mt-7 flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-10">
            <Link className={primaryLinkClassName} href="/contact-us/">
              Contact Us
            </Link>
            <a
              className="text-brand flex items-center gap-4 hover:underline"
              href="tel:+918899770770"
            >
              <PhoneIcon />
              <span>
                <span className="block text-lg">Need Help? Talk To An Expert</span>
                <strong className="block text-2xl">+91 8899770770</strong>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" className="h-10 w-10 shrink-0" viewBox="0 0 40 40">
      <path
        d="M11 6h6l3 8-4 3c2 4 4 6 8 8l3-4 8 3v6c0 2-2 4-4 4C18 34 6 22 6 10c0-2 2-4 5-4Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}
