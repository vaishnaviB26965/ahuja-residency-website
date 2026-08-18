import type { Metadata } from "next";
import Image from "next/image";
import { getContactContent, type ContactContent } from "@/content/contact";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../_components/ContactCta";
import { ContactEnquiryForm } from "./ContactEnquiryForm";

type ContactUsPageProps = {
  params: Promise<{ locale: Locale }>;
};

type PhoneContact =
  ContactContent["directories"]["serviceApartments"]["items"][number];
type LinkContact =
  ContactContent["directories"]["hotels"]["items"][number];
type ContactCard = PhoneContact | LinkContact;

const contactLinkClassName =
  "flex flex-col items-center gap-5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand nav:min-h-[70px] nav:flex-row nav:items-start nav:gap-8 nav:px-[10px] nav:text-left";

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

export default async function ContactUsPage({ params }: ContactUsPageProps) {
  const { locale } = await params;
  const content = getContactContent(locale);

  return (
    <main id="main-content">
      <section className="relative min-h-[475px] bg-[#e3e7af] px-10 py-[30px] text-center nav:min-h-[490px] nav:bg-[linear-gradient(180deg,#124675_0,#809ca0_12%,#e3e7af_30%)] nav:px-[50px] nav:pt-[172px] nav:pb-20 nav:text-left">
        <div className="mx-auto max-w-[1340px]">
          <h1 className="font-display text-[30px] leading-none font-normal text-brand capitalize sm:text-[34px] nav:text-[40px]">
            {content.hero.title}
          </h1>
          <p className="mt-11 text-base leading-7 text-black nav:mt-5">
            {content.hero.description}
          </p>
          <div className="mt-7 flex flex-col gap-7 nav:mt-6 nav:grid nav:max-w-[790px] nav:grid-cols-2 nav:gap-12">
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
              <span>{content.hero.email}</span>
            </a>
          </div>
        </div>
      </section>

      <div className="space-y-[90px] px-5 pt-[35px] pb-[60px] sm:px-8 nav:space-y-[85px] nav:px-[50px] nav:pt-[60px]">
        <ContactDirectory
          contacts={content.directories.serviceApartments.items}
          subtitle={content.directories.serviceApartments.subtitle}
          title={content.directories.serviceApartments.title}
        />

        <ContactDirectory
          contacts={content.directories.hotels.items}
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
          className="mx-auto grid max-w-[1340px] gap-10 nav:grid-cols-[1fr_.94fr] nav:gap-5"
        >
          <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden px-6 py-12 text-center text-white">
            <Image
              alt={content.office.imageAlt}
              className="object-cover"
              fill
              sizes="(min-width: 960px) 50vw, calc(100vw - 40px)"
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
          <div className="py-2 nav:px-0 nav:py-[35px]">
            <ContactEnquiryForm content={content.form} />
          </div>
        </section>
      </div>

      <ContactCta
        contactLabel={content.contact.contactLabel}
        description={content.contact.description}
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
          const cardContent = (
            <>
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
                {"phone" in contact ? (
                  <p className="text-base leading-[1.7] text-black">
                    {contact.contactName}: {formatIndianPhone(contact.phone)}
                  </p>
                ) : null}
              </div>
            </>
          );

          return (
            <article key={contact.label}>
              {"phone" in contact ? (
                <a
                  className={contactLinkClassName}
                  href={`tel:${contact.phone}`}
                >
                  {cardContent}
                </a>
              ) : (
                <Link className={contactLinkClassName} href={contact.href}>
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
