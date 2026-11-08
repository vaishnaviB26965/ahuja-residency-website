import type { PublicTeamMember } from "@/cms/team-data";
import type { AboutContent } from "@/content/about";
import type { ContactContent } from "@/content/contact";
import type { HomeContent } from "@/content/home";

import { Link } from "@/i18n/navigation";
import { AboutTeamNew } from "./AboutTeamNew";
import "./about-new.css";

export function TeamPageNew({
  content,
  members,
  contactDetails,
  hospitalityServices,
}: {
  content: AboutContent;
  members: PublicTeamMember[];
  contactDetails: ContactContent["hero"];
  hospitalityServices: HomeContent["hospitalityServices"];
}) {
  return (
    <main className="about-design-new" id="main-content">
      <AboutTeamNew content={content} members={members} />
      <section
        id="sister-companies"
        className="about-new-services"
        aria-labelledby="about-new-services-title"
      >
        <header className="about-new-services-intro">
          <h2 id="about-new-services-title">{content.redesign.sisterTitle}</h2>
          <p>{content.redesign.sisterDescription}</p>
        </header>
        <div className="about-new-services-grid">
          {[0, 2, 1]
            .map((index) => hospitalityServices.items[index])
            .map((service, index) => (
              <article key={service.title}>
                <svg
                  className="about-new-service-icon"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {index === 0 ? (
                    <>
                      <path d="M5 27h22" />
                      <path d="M7 27V13l9-6 9 6v14" />
                      <path d="m12.5 18.5 2.5 2.5 5-5" />
                    </>
                  ) : index === 1 ? (
                    <>
                      <path d="M4 24h24" />
                      <path d="M6 20h20a10 10 0 0 0-20 0Z" />
                      <path d="M16 10V7" />
                      <circle cx="16" cy="5.5" r="1.5" />
                    </>
                  ) : (
                    <>
                      <path d="M8 15v-4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
                      <path d="M6 15a2 2 0 0 1 2 2v3h16v-3a2 2 0 1 1 4 0v8" />
                      <path d="M4 23v-6a2 2 0 0 1 2-2z" />
                      <path d="M8 23v3M24 23v3" />
                    </>
                  )}
                </svg>
                <h3>{service.title}</h3>
                <p>{content.redesign.sisterDescriptions[index]}</p>
                {service.href !== "http://ahujarentals.com/" ? (
                  <a href={service.href}>
                    {content.redesign.learnAbout} {service.title}
                  </a>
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
            <Link href="/contact-us/">{content.contact.contactLabel}</Link>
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
