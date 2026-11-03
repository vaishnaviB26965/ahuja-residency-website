import type { Metadata } from "next";
import { getContactContent } from "@/content/contact";
import { getManagedHousingContent } from "@/content/managed-housing";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { ContactCta } from "../../_components/ContactCta";
import { ServiceFeature } from "../_components/ServiceFeature";
import { ServiceHero } from "../_components/ServiceHero";
import { ServiceLead } from "../_components/ServiceLead";
import { ManagedHousingPageNew } from "./_components/ManagedHousingPageNew";

type ManagedHousingPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: ManagedHousingPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { metadata } = (await getManagedHousingContent(locale));

  return getLocalizedPageMetadata({
    locale,
    metadata,
    path: "/managed-housing/",
  });
}

export default async function ManagedHousingPage({
  params,
  searchParams,
}: ManagedHousingPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getManagedHousingContent(locale));

  if (resolveDesignReview(query.design).design === "new") {
    return (
      <ManagedHousingPageNew
        contact={(await getContactContent(locale)).hero}
        content={content.redesign}
      />
    );
  }

  return (
    <main id="main-content">
      <ServiceHero image={content.hero.image} title={content.hero.title} />

      <ServiceLead
        label={content.lead.label}
        locale={locale}
        title={content.lead.title}
        variant="managed"
      >
        <h3 className="font-display text-brand text-[20.49px] leading-[1.2] font-normal">
          {content.lead.heading}
        </h3>
        {content.lead.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </ServiceLead>

      <div className="mt-10 nav:mt-[50px] min-[1366px]:mt-[60px]">
        <ServiceFeature
          background="green"
          image={content.features.customized.image}
          imageAlt={content.features.customized.imageAlt}
          overline={content.features.customized.overline}
          paragraphs={content.features.customized.paragraphs}
          size="managed-primary"
          title={content.features.customized.title}
        />
      </div>

      <div className="mt-10 nav:mt-[50px] min-[1366px]:mt-px">
        <ServiceFeature
          background="blue"
          image={content.features.duration.image}
          imageAlt={content.features.duration.imageAlt}
          overline={content.features.duration.overline}
          paragraphs={content.features.duration.paragraphs}
          reverse
          size="managed-secondary"
          title={content.features.duration.title}
        />
      </div>

      <div className="mt-5 lg:mt-[50px]">
        <ContactCta
          contactLabel={content.contact.contactLabel}
          description={content.contact.description}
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
