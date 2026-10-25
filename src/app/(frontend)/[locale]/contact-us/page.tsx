import type { Metadata } from "next";
import Image from "next/image";
import { getContactContent, type ContactContent } from "@/content/contact";
import {
  addDesignReviewToHref,
  resolveDesignReview,
  type SiteDesign,
} from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../_components/ContactCta";
import { PageIntroNew } from "../_components/PageIntroNew";
import { ContactEnquiryForm } from "./ContactEnquiryForm";

type ContactUsPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

type PhoneContact =
  ContactContent["directories"]["serviceApartments"]["items"][number];
type LinkContact =
  ContactContent["directories"]["hotels"]["items"][number];
type ContactCard = PhoneContact | LinkContact;

const contactLinkClassName =
  "flex flex-col items-center gap-5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:min-h-[70px] md:flex-row md:items-start md:gap-2 md:px-[10px] md:text-left";

export async function generateMetadata({
  params,
}: ContactUsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: getContactContent(locale).metadata,
    path: "/contact-us/",
  });
}

export default async function ContactUsPage({
  params,
  searchParams,
}: ContactUsPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = getContactContent(locale);
  const design = resolveDesignReview(query.design).design;
  const usesNewDesign = design === "new";

  return (
    <main
      className={usesNewDesign ? "blog-design-system bg-page contact-typography-new" : undefined}
      id="main-content"
    >
      {usesNewDesign ? (
        <>
          <PageIntroNew
            description={content.hero.description}
            title={content.hero.title}
          />
          <section
            aria-label={content.hero.title}
            className="border-b border-rule px-[clamp(1.25rem,4vw,3.5rem)] py-6"
          >
            <div className="mx-auto flex max-w-[83rem] flex-col justify-center gap-4 sm:flex-row sm:gap-12">
              <a
                className="flex min-h-11 items-center justify-center gap-3 text-brand hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                href={`tel:${content.hero.phone}`}
              >
                <PhoneIcon compact />
                <span>{content.hero.phoneDisplay}</span>
              </a>
              <a
                className="flex min-h-11 items-center justify-center gap-3 text-brand hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                href={`mailto:${content.hero.email}`}
              >
                <EnvelopeIcon />
                <span className="min-w-0 [overflow-wrap:anywhere]">{content.hero.email}</span>
              </a>
            </div>
          </section>
        </>
      ) : (
        <section className="relative min-h-[575px] bg-[#e3e7af] px-10 pt-[130px] pb-10 text-center md:min-h-[529px] md:bg-[linear-gradient(180deg,#124675_0,#809ca0_12%,#e3e7af_30%)] md:pt-[140px] md:pb-20 md:text-left nav:min-h-[459px] nav:px-[50px]">
          <div className="mx-auto max-w-[1340px]">
            <h1 className="font-display text-[30px] leading-none font-normal text-brand capitalize sm:text-[34px] md:text-[40px]">
              {content.hero.title}
            </h1>
            <p className="mt-11 text-base leading-7 text-black md:mt-5">
              {content.hero.description}
            </p>
            <div className="mt-7 flex flex-col gap-7 md:mt-6 nav:grid nav:w-full nav:grid-cols-3 nav:gap-0">
              <a
                className="font-display flex items-center gap-4 text-[22px] leading-tight text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-[27px]"
                href={`tel:${content.hero.phone}`}
              >
                <PhoneIcon />
                <span>{content.hero.phoneDisplay}</span>
              </a>
              <a
                className="font-display flex items-center gap-4 text-[22px] leading-tight text-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-[27px]"
                href={`mailto:${content.hero.email}`}
              >
                <EnvelopeIcon />
                <span className="min-w-0 [overflow-wrap:anywhere]">{content.hero.email}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      <div className={usesNewDesign ? "space-y-[clamp(3.5rem,7vw,6rem)] px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(3rem,6vw,5rem)]" : "space-y-[90px] px-5 pt-[35px] pb-[60px] sm:px-8 md:space-y-[85px] md:px-10 md:pt-[60px] nav:px-[50px]"}>
        <ContactDirectory
          contacts={content.directories.serviceApartments.items}
          design={design}
          subtitle={content.directories.serviceApartments.subtitle}
          title={content.directories.serviceApartments.title}
        />

        <ContactDirectory
          contacts={content.directories.hotels.items}
          design={design}
          note={
            <a
              className="hover:underline"
              href={`tel:${content.directories.hotels.phone}`}
            >
              {content.directories.hotels.noteLabel}{" "}
              {content.directories.hotels.phoneDisplay}
            </a>
          }
          subtitle={content.directories.hotels.subtitle}
          title={content.directories.hotels.title}
        />

        <ContactDirectory
          contacts={content.directories.events.items}
          design={design}
          note={
            <span className="flex flex-col gap-3">
              <span>{content.directories.events.noteLabel}</span>
              {content.directories.events.phones.map((phone) => (
                <a
                  className="inline-flex items-center gap-3 hover:underline"
                  href={`tel:${phone.phone}`}
                  key={phone.phone}
                >
                  <PhoneIcon compact /> {phone.phoneDisplay}
                </a>
              ))}
            </span>
          }
          subtitle={content.directories.events.subtitle}
          title={content.directories.events.title}
        />

        <section
          aria-label={content.office.ariaLabel}
          className={`mx-auto grid max-w-[1340px] gap-10 md:grid-cols-[1fr_.94fr] ${usesNewDesign ? "border border-rule md:gap-0" : "md:gap-5"}`}
        >
          <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden px-6 py-12 text-center text-white">
            <Image
              alt={content.office.imageAlt}
              className="object-cover"
              fill
              sizes="(min-width: 768px) 50vw, calc(100vw - 40px)"
              src={content.office.image}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
            <address className="relative max-w-[600px] text-xl leading-[1.65] not-italic sm:text-2xl">
              <a
                className="font-display block text-[28px] hover:underline sm:text-[32px]"
                href={`mailto:${content.office.email}`}
              >
                {content.office.brandName}
              </a>
              <span className="mt-7 block">
                {content.office.addressLines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < content.office.addressLines.length - 1 ? (
                      <br />
                    ) : null}
                  </span>
                ))}
              </span>
              <a
                className="mt-1 block hover:underline"
                href={`tel:${content.office.phone}`}
              >
                {content.office.phoneDisplay}
              </a>
            </address>
          </div>
          <div className={usesNewDesign ? "bg-page p-[clamp(1.5rem,4vw,3rem)]" : "py-2 md:px-0 md:py-[35px]"}>
            <ContactEnquiryForm content={content.form} design={design} />
          </div>
        </section>
      </div>

      <ContactCta
        contactLabel={content.contact.contactLabel}
        description={content.contact.description}
        design={usesNewDesign ? "new" : undefined}
        expertLabel={content.contact.expertLabel}
        imageAlt={content.contact.imageAlt}
        overline={content.contact.overline}
        title={content.contact.title}
      />
    </main>
  );
}

function ContactDirectory({
  contacts,
  design,
  note,
  subtitle,
  title,
}: {
  contacts: readonly ContactCard[];
  design?: SiteDesign;
  note?: React.ReactNode;
  subtitle: string;
  title: string;
}) {
  const usesNewDesign = design === "new";

  return (
    <section className="mx-auto max-w-[1340px] text-center md:text-left">
      <h2 className={`font-display leading-none font-normal text-brand ${usesNewDesign ? "text-[clamp(1.75rem,3vw,2.375rem)] tracking-[-0.015em]" : "text-[30px] capitalize md:text-[40px]"}`}>
        {title}
      </h2>
      <p className={`font-display leading-none text-brand ${usesNewDesign ? "mt-4 text-[1.125rem]" : "mt-10 text-[20px] capitalize md:mt-5 md:text-[25px]"}`}>
        {subtitle}
      </p>
      {note ? (
        <div className={`font-display mt-5 leading-[1.4] text-brand ${usesNewDesign ? "text-base" : "text-[22px] capitalize md:text-[24px]"}`}>
          {note}
        </div>
      ) : null}
      <div className={`grid md:grid-cols-2 nav:grid-cols-3 ${usesNewDesign ? "mt-8 gap-4" : "mt-12 gap-y-5 md:mt-[51px] md:gap-x-0 md:gap-y-10"}`}>
        {contacts.map((contact) => {
          const cardContent = (
            <>
              <span className="relative block h-[60px] w-[120px] shrink-0 self-start overflow-hidden rounded-md md:self-auto">
                <Image
                  alt=""
                  className="object-cover"
                  fill
                  sizes="120px"
                  src={contact.image}
                />
              </span>
              <div className="w-full md:w-auto">
                <h3 className={`font-display leading-[1.2] font-normal text-brand ${usesNewDesign ? "text-xl" : "text-[26px] capitalize nav:text-[26.24px]"}`}>
                  {contact.label}
                </h3>
                {"phone" in contact ? (
                  <p className="text-base leading-[1.7] text-black">
                    {contact.contactName}: {formatIndianPhone(contact.phone)}
                  </p>
                ) : null}
              </div>
            </>
          );

          return (
            <article className={usesNewDesign ? "border border-rule" : undefined} key={contact.label}>
              {"phone" in contact ? (
                <a
                  className={`${contactLinkClassName} ${usesNewDesign ? "bg-page p-5 md:min-h-[110px] md:items-center" : ""}`}
                  href={`tel:${contact.phone}`}
                >
                  {cardContent}
                </a>
              ) : (
                <Link
                  className={`${contactLinkClassName} ${usesNewDesign ? "bg-page p-5 md:min-h-[110px] md:items-center" : ""}`}
                  href={
                    usesNewDesign
                      ? addDesignReviewToHref(contact.href, "new")
                      : contact.href
                  }
                >
                  {cardContent}
                </Link>
              )}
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
