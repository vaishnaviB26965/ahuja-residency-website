import type { AboutContent } from "@/content/about";
import type { ContactContent } from "@/content/contact";
import type { HomeContent } from "@/content/home";
import { addDesignReviewToHref } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { AboutStoryNew } from "./AboutStoryNew";
import { AboutTeamNew } from "./AboutTeamNew";
import "./about-new.css";

export function AboutPageNew({
  content,
  contactDetails,
  hospitalityServices,
  locale,
}: {
  content: AboutContent;
  contactDetails: ContactContent["hero"];
  hospitalityServices: HomeContent["hospitalityServices"];
  locale: Locale;
}) {
  return (
    <main className="about-design-new" id="main-content">
      <AboutStoryNew
        content={content}
        hospitalityServices={hospitalityServices}
        locale={locale}
      />
      <AboutTeamNew content={content} />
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
