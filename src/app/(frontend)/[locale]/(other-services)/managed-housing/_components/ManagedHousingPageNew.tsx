import Image from "next/image";
import type { ManagedHousingContent } from "@/content/managed-housing";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";
import "./managed-housing-new.css";
import { ManagedHousingEnquiryForm } from "./ManagedHousingEnquiryForm";

export function ManagedHousingPageNew({
  content,
}: {
  content: ManagedHousingContent;
}) {
  return (
    <main className="managed-housing-design-new" id="main-content">
      <section
        aria-labelledby="managed-housing-new-title"
        className="managed-housing-new-hero"
      >
        <div className="managed-housing-new-hero-copy">
          <p className="managed-housing-new-overline">{content.lead.label}</p>
          <h1 id="managed-housing-new-title">{content.lead.title}</h1>
          <p className="managed-housing-new-lede">{content.lead.heading}</p>
          <div className="managed-housing-new-prose">
            {content.lead.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="managed-housing-new-actions">
            <Link
              className="managed-housing-new-action"
              href={addDesignReviewToHref("/contact-us/", "new")}
            >
              {content.contact.contactLabel}
            </Link>
            <a
              className="managed-housing-new-text-action"
              href={`tel:${content.form.phone}`}
            >
              {content.contact.expertLabel}
              <span>{content.form.phoneDisplay}</span>
            </a>
          </div>
        </div>
        <div className="managed-housing-new-hero-image">
          <Image
            alt={content.features.customized.imageAlt}
            fill
            priority
            sizes="(min-width: 60rem) 50vw, 100vw"
            src={content.features.customized.image}
          />
        </div>
      </section>

      <section
        aria-labelledby="managed-housing-new-customized-title"
        className="managed-housing-new-statement"
      >
        <div>
          <p className="managed-housing-new-overline">
            {content.features.customized.overline}
          </p>
          <h2 id="managed-housing-new-customized-title">
            {content.features.customized.title}
          </h2>
        </div>
        <div className="managed-housing-new-prose">
          {content.features.customized.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="managed-housing-new-duration-title"
        className="managed-housing-new-feature"
      >
        <div className="managed-housing-new-feature-image">
          <Image
            alt={content.features.duration.imageAlt}
            fill
            sizes="(min-width: 60rem) 50vw, 100vw"
            src={content.features.duration.image}
          />
        </div>
        <div className="managed-housing-new-feature-copy">
          <p className="managed-housing-new-overline">
            {content.features.duration.overline}
          </p>
          <h2 id="managed-housing-new-duration-title">
            {content.features.duration.title}
          </h2>
          <div className="managed-housing-new-prose">
            {content.features.duration.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="managed-housing-new-contact-title"
        className="managed-housing-new-contact"
      >
        <div className="managed-housing-new-contact-copy">
          <p className="managed-housing-new-overline">
            {content.contact.overline}
          </p>
          <h2 id="managed-housing-new-contact-title">
            {content.contact.title}
          </h2>
          <p>{content.contact.description}</p>
          <div className="managed-housing-new-contact-actions">
            <Link href={addDesignReviewToHref("/contact-us/", "new")}>
              {content.contact.contactLabel}
            </Link>
            <a href={`tel:${content.form.phone}`}>
              <span>{content.contact.expertLabel}</span>
              <strong>{content.form.phoneDisplay}</strong>
            </a>
          </div>
        </div>
        <ManagedHousingEnquiryForm content={content.form} />
      </section>
    </main>
  );
}
