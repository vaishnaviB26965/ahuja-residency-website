import Image from "next/image";
import type { PublicImage } from "@/cms/media-data";
import {
  addDesignReviewToHref,
  type SiteDesign,
} from "@/design-review";
import { ActionLink } from "./Action";
import { SectionHeading } from "./SectionHeading";

import "./contact-cta-new.css";

const defaultDescription =
  "Whether you’re planning a business trip, looking for long-stay solutions, or exploring our serviced residences, our team is here to help. From booking the right room to guiding you through extended stays or customized housing, we ensure clarity at every step.";

export function ContactCta({
  backgroundImage,
  contactLabel = "Contact Us",
  design,
  description = defaultDescription,
  expertLabel = "Need Help? Talk To An Expert",
  imageAlt = "Ahuja Residences courtyard seating",
  image,
  overline = "Contact Us",
  title = "Let’s Make Your Next Stay Effortless",
  phoneDisplay = "+91 8899770770",
  phoneNumber = "+918899770770",
  variant = "default",
}: {
  backgroundImage?: PublicImage;
  contactLabel?: string;
  design?: SiteDesign;
  description?: string;
  expertLabel?: string;
  imageAlt?: string;
  image?: PublicImage;
  overline?: string;
  title?: string;
  phoneDisplay?: string;
  phoneNumber?: string;
  variant?: "default" | "partner" | "service";
}) {
  const serviceLayout = variant !== "default";

  return (
    <section
      aria-labelledby="contact-cta-title"
      className={`relative isolate overflow-hidden px-5 pt-5 sm:px-8 ${design === "new" ? "contact-cta-new" : ""} ${
        serviceLayout ? "nav:pt-[120px]" : "lg:pt-[120px]"
      }`}
    >
      <Image
        alt=""
        aria-hidden="true"
        className="-z-10 object-cover"
        fill
        sizes="100vw"
        src={
          backgroundImage?.url ??
          "https://ahujaresidences.com/wp-content/uploads/2025/03/74871-1.png"
        }
      />
      <div className="content-scroll-reveal relative mx-auto grid max-w-[1320px] overflow-hidden lg:grid-cols-[35%_65%]">
        <div
          className={`relative ${
            serviceLayout
              ? "min-h-[200px] nav:min-h-[500px]"
              : "min-h-64 lg:min-h-[500px]"
          }`}
        >
          <Image
            alt={image?.alt ?? imageAlt}
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 35vw, calc(100vw - 40px)"
            src={
              image?.url ??
              "https://ahujaresidences.com/wp-content/uploads/2025/03/75513.jpg.jpeg"
            }
          />
        </div>
        <div
          className={`bg-surface flex flex-col justify-center px-5 sm:px-10 ${
            serviceLayout
              ? `py-5 nav:min-h-[500px] nav:p-[50px] ${
                  variant === "partner" ? "min-h-[595px]" : "min-h-[524px]"
                }`
              : "py-10 lg:p-12"
          }`}
        >
          <SectionHeading
            align="left"
            id="contact-cta-title"
            overline={overline}
            title={title}
          />
          <p className="mt-6 max-w-3xl text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-ink">
            {description}
          </p>
          <div className="mt-7 flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-10">
            <ActionLink
              href={
                design
                  ? addDesignReviewToHref("/contact-us/", design)
                  : "/contact-us/"
              }
            >
              {contactLabel}
            </ActionLink>
            <a
              className="text-brand flex items-center gap-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={`tel:${phoneNumber}`}
            >
              <PhoneIcon />
              <span>
                <span className="block text-lg">{expertLabel}</span>
                <strong className="block text-2xl">{phoneDisplay}</strong>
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
