import type { AboutContent } from "@/content/about";
import type { ContactContent } from "@/content/contact";
import type { HomeContent } from "@/content/home";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";
import { AboutStoryNew } from "./AboutStoryNew";
import { AboutTeamNew } from "./AboutTeamNew";
import "./about-new.css";

export function AboutPageNew({
  content,
  contactDetails,
  hospitalityServices,
}: {
  content: AboutContent;
  contactDetails: ContactContent["hero"];
  hospitalityServices: HomeContent["hospitalityServices"];
}) {
  return (
    <main className="about-design-new" id="main-content">
      <AboutStoryNew content={content} />
      <AboutTeamNew content={content} />
      <section className="about-new-services" aria-labelledby="about-new-services-title">
        <h2 id="about-new-services-title">{content.redesign.sisterTitle}</h2>
        <p>{content.redesign.sisterDescription}</p>
        <div className="about-new-services-grid">
          {[0, 2, 1].map((index) => hospitalityServices.items[index]).map((service, index) => (
            <article key={service.title}>
              <h3>{service.title}</h3>
              <p>{content.redesign.sisterDescriptions[index]}</p>
              {service.href !== "http://ahujarentals.com/" ? (
                <a href={service.href}>{content.redesign.learnAbout} {service.title}</a>
              ) : null}
            </article>
          ))}
        </div>
      </section>
      <section
        aria-labelledby="about-new-contact-title"
        className="about-new-contact"
      >
        <div>
          <p className="about-new-overline">{content.contact.overline}</p>
          <h2 id="about-new-contact-title">{content.contact.title}</h2>
        </div>
        <div>
          <p>{content.contact.description}</p>
          <div className="about-new-contact-actions">
            <Link href={addDesignReviewToHref("/contact-us/", "new")}>
              {content.contact.contactLabel}
            </Link>
            <a href={`tel:${contactDetails.phone}`}>
              <span>{content.contact.expertLabel}</span>
              <strong>{contactDetails.phoneDisplay}</strong>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
