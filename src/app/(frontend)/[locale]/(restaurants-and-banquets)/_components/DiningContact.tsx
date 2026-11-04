import Image from "next/image";
import { getLocale } from "next-intl/server";
import { getContactContent } from "@/content/contact";
import type { Locale } from "@/i18n/locales";
import type { CSSProperties } from "react";
import { addDesignReviewToHref, type SiteDesign } from "@/design-review";
import { Link } from "@/i18n/navigation";

export async function DiningContact({
  contactLabel,
  copy,
  design,
  expertLabel,
  enquiryHref,
  imageAlt,
  mobileHeight = 766,
  overline,
  phone,
  phoneHref,
  tabletHeight,
  title,
}: {
  contactLabel: string;
  copy: string;
  design?: SiteDesign;
  expertLabel: string;
  enquiryHref?: string;
  imageAlt: string;
  mobileHeight?: number;
  overline: string;
  phone: string;
  phoneHref: string;
  tabletHeight?: number;
  title: string;
}) {
  const shared = await getContactContent(await getLocale() as Locale);
  const dimensions = {
    "--contact-mobile-height": `${mobileHeight}px`,
    "--contact-tablet-height": `${tabletHeight ?? mobileHeight}px`,
  } as CSSProperties;

  return (
    <section
      aria-labelledby="dining-contact-title"
      className={`bg-contact-blue relative isolate h-[var(--contact-mobile-height)] overflow-hidden px-5 pt-5 sm:h-[var(--contact-tablet-height)] sm:px-8 nav:h-[620px] nav:pt-[120px] ${design === "new" ? "dining-contact-new" : ""}`}
      style={dimensions}
    >
      <Image
        alt=""
        aria-hidden="true"
        className="-z-10 object-cover opacity-50"
        fill
        sizes="100vw"
        src={shared.sharedImages.background}
      />
      <div className="content-scroll-reveal mx-auto grid h-[calc(100%-20px)] max-w-[1340px] overflow-hidden bg-surface nav:h-[500px] nav:grid-cols-[35%_65%]">
        <div className="relative min-h-[100px] nav:min-h-[500px]">
          <Image
            alt={imageAlt}
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 35vw, 90vw"
            src={shared.sharedImages.courtyard}
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:p-[50px]">
          <p className="font-display text-brand text-sm uppercase">{overline}</p>
          <h2
            className="font-display text-brand mt-3 text-[1.875rem] leading-none font-normal sm:text-[2.5rem]"
            id="dining-contact-title"
          >
            {title}
          </h2>
          <p className="mt-5 max-w-[900px] text-base leading-[1.7] text-black">{copy}</p>
          <div className="mt-7 flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-9">
            <Link
              className="font-display bg-accent inline-flex min-h-[50px] items-center justify-center rounded-[25px] px-[30px] text-sm uppercase text-white transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              href={
                enquiryHref ?? (design
                  ? addDesignReviewToHref("/contact-us/", design)
                  : "/contact-us/")
              }
            >
              {contactLabel}
            </Link>
            <a
              className="text-brand rounded-sm text-left hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href={phoneHref}
            >
              <span className="block text-base">{expertLabel}</span>
              <strong className="mt-2 block text-2xl leading-none font-medium">{phone}</strong>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
