import Image from "next/image";
import type { Metadata } from "next";
import { getHospitalityServicesContent } from "@/content/hospitality-services";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../../_components/ContactCta";
import { PageIntroNew } from "../../_components/PageIntroNew";
import { ServiceFeature } from "../_components/ServiceFeature";
import { ServiceHero } from "../_components/ServiceHero";

const serviceCardClassNames = [
  "min-h-[291px] nav:min-h-[235px] min-[1366px]:min-h-[232px]",
  "min-h-[268px] nav:min-h-[235px] min-[1366px]:min-h-[232px]",
  "min-h-[291px] nav:min-h-[235px] min-[1366px]:min-h-[232px]",
  "min-h-[291px] nav:min-h-[232px]",
  "min-h-[291px] nav:min-h-[232px]",
  "min-h-[287px] nav:min-h-[232px]",
  "min-h-[304px] nav:min-h-[259px] min-[1366px]:min-h-[232px]",
  "min-h-[291px] nav:min-h-[259px] min-[1366px]:min-h-[232px]",
  "min-h-[341px] nav:min-h-[259px] min-[1366px]:min-h-[232px]",
] as const;

type HospitalityServicesPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: HospitalityServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = (await getHospitalityServicesContent(locale));

  return getLocalizedPageMetadata({
    locale,
    metadata,
    path: "/hospitality-services/",
  });
}

export default async function HospitalityServicesPage({
  params,
  searchParams,
}: HospitalityServicesPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getHospitalityServicesContent(locale));
  const review = resolveDesignReview(query.design);
  const design = review.enabled ? review.design : undefined;

  return (
    <main
      className={design === "new" ? "pattern-page-new" : undefined}
      id="main-content"
    >
      {design === "new" ? (
        <PageIntroNew title={content.hero.title} />
      ) : (
        <ServiceHero image={content.hero.image} largeTitle title={content.hero.title} />
      )}

      <section
        aria-labelledby="lpcs-services-title"
        className="hospitality-services mt-[50px] min-h-[3083px] px-5 pt-[10px] nav:min-h-[988px] nav:px-10 min-[1366px]:min-h-[957px]"
      >
        <div className="text-center">
          <p className="font-display text-brand text-xl leading-none font-normal nav:text-[22px]">
            {content.services.overline}
          </p>
          <h2
            className="font-display text-brand mt-4 text-[30px] leading-[1.1] font-normal nav:mt-5 nav:text-[40px] nav:leading-none"
            id="lpcs-services-title"
          >
            {content.services.title}
          </h2>
        </div>
        <div className="content-scroll-reveal mx-auto mt-[57px] grid max-w-[1180px] gap-[30px] nav:mt-[60px] nav:grid-cols-3 nav:gap-x-[30px] nav:gap-y-10 nav:px-5 min-[1366px]:max-w-[1340px]">
          {content.services.items.map((service, index) => {
            const cardClassName = serviceCardClassNames[index];

            if (!cardClassName) {
              throw new Error(`Missing hospitality card style at index ${index}`);
            }

            return (
              <article
                className={`flex flex-col items-center justify-center gap-[15px] rounded-[20px] bg-white p-[30px] text-center nav:flex-row nav:items-start nav:justify-start nav:gap-[30px] nav:text-left ${cardClassName}`}
                key={service.title}
              >
                <Image
                  alt=""
                  aria-hidden="true"
                  className="h-20 w-20 shrink-0 object-contain"
                  height={128}
                  src={service.icon}
                  width={128}
                />
                <div>
                  <h3 className="font-display text-brand text-xl leading-tight font-normal">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.6] text-[#333] nav:mt-2 nav:leading-[1.5]">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="asset-management-heading mt-10 flex min-h-[180px] items-center justify-center bg-[#e3e7af] px-5 nav:mt-[50px] nav:min-h-[200px] min-[1366px]:min-h-[70px]">
        <h2
          className="font-display text-brand text-center text-[30px] leading-[1.1] font-normal sm:text-[40px]"
          id="asset-management-title"
        >
          {content.assets.title}
        </h2>
      </section>
      <div aria-labelledby="asset-management-title">
        <ServiceFeature
          background="green"
          image={content.assets.maintenance.image}
          imageAlt={content.assets.maintenance.imageAlt}
          points={content.assets.maintenance.points}
          size="asset-primary"
          title={content.assets.maintenance.title}
        />
        <div className="mt-10 nav:mt-[50px] min-[1366px]:mt-px">
          <ServiceFeature
            background="blue"
            image={content.assets.tenancy.image}
            imageAlt={content.assets.tenancy.imageAlt}
            points={content.assets.tenancy.points}
            reverse
            size="asset-secondary"
            title={content.assets.tenancy.title}
          />
        </div>
        <div className="mt-10 nav:mt-[50px] min-[1366px]:mt-px">
          <ServiceFeature
            background="green"
            image={content.assets.tailored.image}
            imageAlt={content.assets.tailored.imageAlt}
            points={content.assets.tailored.points}
            size="asset-tertiary"
            title={content.assets.tailored.title}
          />
        </div>
      </div>

      <section
        aria-labelledby="hospitality-contact-title"
        className="hospitality-contacts mt-[50px] px-5 sm:px-10"
      >
        <div className="flex min-h-[90px] flex-col items-center justify-center text-center nav:min-h-[102px]">
          <p className="font-display text-brand text-xl leading-[1.2] font-normal sm:text-[22px]">
            {content.contacts.overline}
          </p>
          <h2
            className="font-display text-brand mt-3 text-[30px] leading-[1.1] font-normal sm:text-[40px]"
            id="hospitality-contact-title"
          >
            {content.contacts.title}
          </h2>
        </div>
        <div className="content-scroll-reveal mx-auto grid min-h-[620px] max-w-[1180px] gap-5 py-[10px] nav:min-h-[226px] nav:grid-cols-3 min-[1366px]:max-w-[1340px]">
          <ContactCard
            description={content.contacts.projects.description}
            href={content.contacts.projects.href}
            label={`${content.contacts.projects.name}: ${content.contacts.projects.phone}`}
            size="large"
            title={content.contacts.projects.title}
          />
          <ContactCard
            description={content.contacts.facilities.description}
            href={content.contacts.facilities.href}
            label={`${content.contacts.facilities.name}: ${content.contacts.facilities.phone}`}
            size="medium"
            title={content.contacts.facilities.title}
          />
          <ContactCard
            description={content.contacts.digital.description}
            href={content.contacts.digital.href}
            label={content.contacts.digital.email}
            size="small"
            title={content.contacts.digital.title}
          />
        </div>
      </section>

      <div className="mt-[50px]">
        <ContactCta
          contactLabel={content.contact.contactLabel}
          description={content.contact.description}
          design={design}
          expertLabel={content.contact.expertLabel}
          imageAlt={content.contact.imageAlt}
          overline={content.contact.overline}
          title={content.contact.title}
          variant="service"
        />
      </div>
    </main>
  );
}

function ContactCard({
  description,
  href,
  label,
  size,
  title,
}: {
  description: string;
  href: string;
  label: string;
  size: "large" | "medium" | "small";
  title: string;
}) {
  return (
    <article
      className={`px-5 py-[25px] text-center nav:min-h-[206px] ${
        size === "large"
          ? "min-h-[233px]"
          : size === "medium"
            ? "min-h-[206px]"
            : "min-h-[121px]"
      }`}
    >
      <h3 className="font-display text-brand text-xl leading-tight font-normal">
        {title}
      </h3>
      <a
        className="text-brand mt-5 block text-lg font-semibold break-words hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        href={href}
      >
        {label}
      </a>
      <p className="mt-4 text-base leading-[1.6] text-[#444]">{description}</p>
    </article>
  );
}
