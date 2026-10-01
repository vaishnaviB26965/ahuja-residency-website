import Image from "next/image";
import type { ContactContent } from "@/content/contact";
import type { ManagedHousingContent } from "@/content/managed-housing";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";
import { ManagedHousingEnquiryForm } from "./ManagedHousingEnquiryForm";
import "./managed-housing-new.css";

export function ManagedHousingPageNew({
  contact,
  content,
}: {
  contact: ContactContent["hero"];
  content: ManagedHousingContent["redesign"];
}) {
  const sisterCompaniesHref = addDesignReviewToHref("/our-team/#sister-companies", "new");

  return (
    <main className="managed-housing-design-new" id="main-content">
      <section aria-labelledby="managed-housing-new-title" className="managed-housing-new-hero">
        <div className="managed-housing-new-hero-copy">
          <h1 id="managed-housing-new-title">{content.hero.title}</h1>
          <p className="managed-housing-new-lede">{content.hero.description}</p>
          <div className="managed-housing-new-actions">
            <a className="managed-housing-new-action" href="#enquiry">
              {content.hero.enquiryLabel}
            </a>
            <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
          </div>
        </div>
        <div className="managed-housing-new-hero-image">
          <Image
            alt={content.hero.imageAlt}
            fill
            priority
            sizes="(max-width: 860px) 100vw, 50vw"
            src={content.hero.image}
          />
        </div>
      </section>

      <div className="managed-housing-new-details">
        <section aria-labelledby="managed-housing-new-services-title">
          <h2 id="managed-housing-new-services-title">{content.services.title}</h2>
          <ul className="managed-housing-new-services">
            {content.services.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="managed-housing-new-note">{content.services.note}</p>
          <p className="managed-housing-new-note">
            {content.services.managementPrefix}{" "}
            <Link href={sisterCompaniesHref}>{content.services.managementLabel}</Link>
            {content.services.managementSuffix}{" "}
            {content.services.japanesePrefix}{" "}
            <Link href={sisterCompaniesHref}>{content.services.japaneseLabel}</Link>
            {content.services.japaneseSuffix}
          </p>
        </section>
        <section aria-labelledby="managed-housing-new-process-title">
          <h2 id="managed-housing-new-process-title">{content.process.title}</h2>
          <ol className="managed-housing-new-steps">
            {content.process.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section
        aria-labelledby="managed-housing-new-contact-title"
        className="managed-housing-new-contact"
        id="enquiry"
        tabIndex={-1}
      >
        <div className="managed-housing-new-contact-copy">
          <h2 id="managed-housing-new-contact-title">{content.contact.title}</h2>
          <p id="managed-housing-form-status">{content.contact.description}</p>
          <div className="managed-housing-new-contact-actions">
            <a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <ManagedHousingEnquiryForm content={content.form} />
      </section>
      <nav aria-label={content.mobile.ariaLabel} className="managed-housing-mobile-actions">
        <a href="#enquiry">{content.mobile.enquiryLabel}</a>
        <a href={`tel:${contact.phone}`}>{content.mobile.callLabel}</a>
      </nav>
    </main>
  );
}
