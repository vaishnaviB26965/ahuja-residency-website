import { MobileStayActions } from "../../_components/MobileStayActions";
import type { PublicFaqPage } from "@/cms/resource-page-data";
import type { HelpContent } from "@/content/help";
import { addDesignReviewToHref } from "@/design-review";
import { Link } from "@/i18n/navigation";
import "./help-new.css";

export function HelpPageNew({
  content,
  page,
}: {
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

      <MobileStayActions />
    </main>
  );
}
