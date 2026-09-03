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

      <section
        aria-labelledby="help-new-faqs-title"
        className="help-new-faqs"
      >
        <h2 id="help-new-faqs-title">{content.faqsTitle}</h2>
        <div className="help-new-faq-columns">
          {page.faqGroups.map((group) => (
            <section aria-labelledby={`help-${group.key}-title`} key={group.key}>
              <h3 id={`help-${group.key}-title`}>{group.title}</h3>
              {group.items.map((faq, index) => (
                <details
                  key={faq.question}
                  name="help-faq"
                  open={group.openFirst && index === 0}
                >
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
    </main>
  );
}
