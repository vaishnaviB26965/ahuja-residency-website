import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getWhistleblowerPolicyContent } from "@/content/whistleblower-policy";
import { resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { getLocalizedPageMetadata } from "@/i18n/page-metadata";
import { PageIntroNew } from "../_components/PageIntroNew";
import { PageHero } from "../_components/PageHero";

import "./whistleblower-new.css";

type WhistleblowerPolicyPageProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: WhistleblowerPolicyPageProps): Promise<Metadata> {
  const { locale } = await params;

  return getLocalizedPageMetadata({
    locale,
    metadata: (await getWhistleblowerPolicyContent(locale)).metadata,
    path: "/whistleblower-policy/",
  });
}

function PolicySection({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <section className="content-scroll-reveal">
      <h2 className="font-display text-[2.125rem] leading-[1.1] font-normal text-brand">
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-lg leading-[1.7] text-ink">{children}</div>
    </section>
  );
}

function PolicyList({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-[50px] leading-[1.511] marker:text-brand">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function WhistleblowerPolicyPage({
  params,
  searchParams,
}: WhistleblowerPolicyPageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const content = (await getWhistleblowerPolicyContent(locale));
  const usesNewDesign = resolveDesignReview(query.design).design === "new";

  return (
    <main
      className={
        usesNewDesign ? "blog-design-system policy-design-new" : undefined
      }
      id="main-content"
    >
      {usesNewDesign ? (
        <PageIntroNew
          description={content.metadata.description}
          title={content.hero.title}
        />
      ) : (
        <PageHero title={content.hero.title} />
      )}
      <article className="mx-auto max-w-[1056px] space-y-10 px-5 py-[60px] sm:px-8 lg:px-0">
        <PolicySection title={content.introduction.title}>
          {content.introduction.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </PolicySection>

        <PolicySection title={content.reportable.title}>
          <p>{content.reportable.introduction}</p>
          <PolicyList items={content.reportable.items} />
        </PolicySection>

        <PolicySection title={content.reporting.title}>
          <p>{content.reporting.introduction}</p>
          <div>
            <strong className="block text-brand">
              {content.reporting.emailLabel}
            </strong>
            <a
              className="underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
              href={`mailto:${content.reporting.email}`}
            >
              {content.reporting.email}
            </a>
          </div>
          <div>
            <strong className="block text-brand">
              {content.reporting.writtenLabel}
            </strong>
            <address className="not-italic">
              {content.reporting.recipientTitle}
              <br />
              {content.reporting.contactLabel} {content.reporting.contactName}
              <br />
              {content.reporting.addressLines.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < content.reporting.addressLines.length - 1 ? (
                    <br />
                  ) : null}
                </span>
              ))}
            </address>
          </div>
          <p>{content.reporting.anonymity}</p>
        </PolicySection>

        <PolicySection title={content.applicability.title}>
          <p>{content.applicability.introduction}</p>
          <PolicyList items={content.applicability.items} />
        </PolicySection>

        <PolicySection title={content.commitments.title}>
          <PolicyList items={content.commitments.items} />
        </PolicySection>

        <PolicySection title={content.exclusions.title}>
          <p>{content.exclusions.introduction}</p>
          <PolicyList items={content.exclusions.items} />
        </PolicySection>

        <PolicySection title={content.responsibility.title}>
          {content.responsibility.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </PolicySection>
      </article>
    </main>
  );
}
