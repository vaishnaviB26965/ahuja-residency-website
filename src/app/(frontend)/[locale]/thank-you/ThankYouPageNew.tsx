import type { ContactContent } from "@/content/contact";
import type { StatusPagesContent } from "@/content/status-pages";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";
import "./thank-you-new.css";

export function ThankYouPageNew({ content, contact }: {
  content: StatusPagesContent["thankYou"]["redesign"];
  contact: ContactContent["hero"];
}) {
  return (
    <main className="thank-you-design-new" id="main-content">
      <section className="thank-you-new-intro">
        <div aria-hidden="true" className="thank-you-new-mark">✓</div>
        <h1>{content.title}</h1>
        <p>{content.notice}</p>
      </section>
      <section className="thank-you-new-steps" aria-label={content.nextTitle}>
        {content.steps.map((step) => (
          <div key={step.title}>
            <h2>{step.title}</h2>
            <p>{step.description}</p>
          </div>
        ))}
      </section>
      <section className="thank-you-new-contact" aria-labelledby="thank-you-contact-title">
        <div>
          <h2 id="thank-you-contact-title">{content.contactTitle}</h2>
          <p>{content.contactDescription}</p>
        </div>
        <div>
          <a className="thank-you-new-phone" href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a>
          <div className="thank-you-new-contact-links">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <Link href={addDesignReviewToHref("/faqs/#direct", "new")}>{content.directLabel}</Link>
          </div>
        </div>
      </section>
      <div className="thank-you-new-actions">
        <Link className="design-button design-button-outline" href={addDesignReviewToHref("/", "new")}>{content.homeLabel}</Link>
        <Link className="design-button" href={addDesignReviewToHref("/blogs/search-listing/", "new")}>{content.staysLabel}</Link>
      </div>
    </main>
  );
}
