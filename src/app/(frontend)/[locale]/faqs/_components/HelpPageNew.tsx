import { MobileStayActions } from "../../_components/MobileStayActions";
import type { PublicFaqPage } from "@/cms/resource-page-data";
import type { PublicContactCta } from "@/cms/site-settings-data";
import type { ContactContent } from "@/content/contact";
import type { HelpContent } from "@/content/help";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";
import "./help-new.css";

export function HelpPageNew({
  contact,
  contactContent,
  content,
  page,
}: {
  contact: PublicContactCta;
  contactContent: ContactContent;
  content: HelpContent;
  page: PublicFaqPage;
}) {
  return (
    <main className="help-design-new" id="main-content">
      <section className="help-new-title">
        <h1>{content.title}</h1>
      </section>

      <section
        aria-labelledby="help-new-faqs-title"
        className="help-new-faqs"
      >
        <h2 id="help-new-faqs-title">{content.faqsTitle}</h2>
        <div className="help-new-faq-columns">
          {page.faqGroups.map((group) => (
            <section aria-labelledby={`help-${group.key}-title`} key={group.key}>
              <h3 id={`help-${group.key}-title`}>{group.title}</h3>
              {group.items.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    <span>{faq.question}</span>
                    <span aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
      </section>

      <section
        aria-label={content.routesAriaLabel}
        className="help-new-routes"
      >
        {content.routes.map((route) => (
          <article key={route.title}>
            <h2>{route.title}</h2>
            <p>{route.description}</p>
            <Link href={addDesignReviewToHref(route.href, "new")}>
              {route.label}
            </Link>
          </article>
        ))}
      </section>

      <section
        aria-label={contactContent.office.ariaLabel}
        className="help-new-contact-summary"
      >
        <div>
          <p>{content.reservationsLabel}</p>
          <a href={`tel:${contactContent.hero.phone}`}>
            {contactContent.hero.phoneDisplay}
          </a>
          <a href={`mailto:${contactContent.hero.email}`}>
            {contactContent.hero.email}
          </a>
        </div>
        <address>
          <p>{content.officeLabel}</p>
          <strong>{contactContent.office.brandName}</strong>
          {contactContent.office.addressLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
          <a href={`tel:${contactContent.office.phone}`}>
            {contactContent.office.phoneDisplay}
          </a>
        </address>
      </section>

      <section aria-labelledby="direct" className="help-new-direct">
        <h2 id="direct">{content.direct.title}</h2>
        <p>{content.direct.description}</p>
        <h3>{content.direct.apartments}</h3>
        <div className="help-new-direct-grid">
          {contactContent.directories.serviceApartments.items.map((person) => (
            <article key={person.label}>
              <h4>{person.label}</h4>
              <p>{person.contactName}</p>
              <a href={`tel:${person.phone}`}>{person.phone}</a>
            </article>
          ))}
        </div>
        <div className="help-new-direct-teams">
          <div>
            <h3>{content.direct.hotels}</h3>
            <p>{content.direct.hotelsDescription}</p>
            <a href={`tel:${contactContent.directories.hotels.phone}`}>
              {contactContent.directories.hotels.phoneDisplay}
            </a>
          </div>
          <div>
            <h3>{content.direct.events}</h3>
            <p>{content.direct.eventsDescription}</p>
            <div className="help-new-direct-phones">
              {contactContent.directories.events.phones.map((phone) => (
                <a href={`tel:${phone.phone}`} key={phone.phone}>{phone.phoneDisplay}</a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="help-new-contact-title"
        className="help-new-contact"
      >
        <div>
          <p>{contact.overline}</p>
          <h2 id="help-new-contact-title">{contact.title}</h2>
        </div>
        <div>
          <p>{contact.description}</p>
          <div>
            <Link href={addDesignReviewToHref("/contact-us/", "new")}>
              {contact.contactLabel}
            </Link>
            <a href={`tel:${contact.phoneNumber}`}>
              <span>{contact.expertLabel}</span>
              <strong>{contact.phoneDisplay}</strong>
            </a>
          </div>
        </div>
      </section>
      <MobileStayActions />
    </main>
  );
}
