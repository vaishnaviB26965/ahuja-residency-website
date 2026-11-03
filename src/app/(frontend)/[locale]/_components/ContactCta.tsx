import Image from "next/image";
import { getLocale } from "next-intl/server";
import { getContactContent } from "@/content/contact";
import type { Locale } from "@/i18n/locales";
import type { PublicImage } from "@/cms/media-data";
import {
  addDesignReviewToHref,
  type SiteDesign,
} from "@/design-review";
import { ActionLink } from "./Action";
import { SectionHeading } from "./SectionHeading";

import "./contact-cta-new.css";

export async function ContactCta({
  backgroundImage,
  contactLabel,
  design,
  description,
  expertLabel,
  imageAlt,
  image,
  overline,
  title,
  phoneDisplay,
  phoneNumber,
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
  const shared = await getContactContent(await getLocale() as Locale);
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
          shared.sharedImages.background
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
            alt={image?.alt ?? imageAlt ?? shared.contact.imageAlt}
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 35vw, calc(100vw - 40px)"
            src={
              image?.url ??
              shared.sharedImages.courtyard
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
            overline={overline ?? shared.contact.overline}
            title={title ?? shared.contact.title}
          />
          <p className="mt-6 max-w-3xl text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-ink">
            {description ?? shared.contact.description}
          </p>
          <div className="mt-7 flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-10">
            <ActionLink
              href={
                design
                  ? addDesignReviewToHref("/contact-us/", design)
                  : "/contact-us/"
              }
            >
              {contactLabel ?? shared.contact.contactLabel}
            </ActionLink>
            <a
              className="text-brand flex items-center gap-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={`tel:${phoneNumber ?? shared.hero.phone}`}
            >
              <PhoneIcon />
              <span>
                <span className="block text-lg">{expertLabel ?? shared.contact.expertLabel}</span>
                <strong className="block text-2xl">{phoneDisplay ?? shared.hero.phoneDisplay}</strong>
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
