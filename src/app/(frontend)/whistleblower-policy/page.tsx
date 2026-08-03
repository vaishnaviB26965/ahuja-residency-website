import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ResourceHero } from "../_components/ResourceHero";

export const metadata: Metadata = {
  title: "WhistleBlower Policy - Ahuja Residences",
  description:
    "How employees, partners, vendors, and stakeholders can report concerns to Ahuja Residences confidentially.",
};

const reportableConcerns = [
  "Financial irregularities, misrepresentation, or fraud",
  "Corruption, bribery, or abuse of authority",
  "Misuse of company assets or resources",
  "Violations of laws, regulations, or internal policies",
  "Harassment, discrimination, or retaliation",
  "Health, safety, or environmental risks",
] as const;

const applicableGroups = [
  "All employees across levels (permanent, contractual, part-time, trainees, interns)",
  "Directors and Board members",
  "Vendors, suppliers, contractors, and service providers",
  "Business partners, consultants, and associates",
] as const;

const commitments = [
  "All genuine concerns will be reviewed fairly and objectively",
  "Confidentiality will be maintained to the fullest extent possible",
  "Retaliation against whistleblowers acting in good faith will not be tolerated",
  "Appropriate corrective action will be taken wherever required",
] as const;

const excludedMatters = [
  "Vague, unclear, or unverifiable complaints",
  "Matters already pending before courts or statutory authorities",
  "Personal employment or service-related grievances are covered under labour laws",
  "Trivial or frivolous complaints",
  "Knowingly false or malicious allegations may result in disciplinary action.",
] as const;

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

export default function WhistleblowerPolicyPage() {
  return (
    <main id="main-content">
      <ResourceHero
        image="https://kamper.templaza.net/wp-content/uploads/2024/08/bg-breadcrumb.jpg"
        title="WhistleBlower Policy"
        unoptimized
      />
      <article className="mx-auto max-w-[1056px] space-y-10 px-5 py-[60px] sm:px-8 lg:px-0">
        <PolicySection title="Speak Up With Confidence">
          <p>
            At Ahuja Residences, integrity, fairness, and accountability are
            core to how we operate. We encourage employees, partners, vendors,
            and stakeholders to speak up if they observe misconduct, unethical
            behavior, or violations of our policies.
          </p>
          <p>
            All concerns raised in good faith are taken seriously and handled
            with strict confidentiality.
          </p>
        </PolicySection>

        <PolicySection title="What You Can Report">
          <p>You may report concerns related to, but not limited to:</p>
          <PolicyList items={reportableConcerns} />
        </PolicySection>

        <PolicySection title="How to Report a Concern">
          <p>Concerns can be raised through any of the following channels:</p>
          <div>
            <strong className="block text-brand">Email:</strong>
            <a
              className="underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
              href="mailto:whistleblower@ahujaresidency.com"
            >
              whistleblower@ahujaresidency.com
            </a>
          </div>
          <div>
            <strong className="block text-brand">Written Communication:</strong>
            <address className="not-italic">
              Head of Whistleblower Policy
              <br />
              Mr. Rakesh Sharma
              <br />
              Aspen Greens 21, Nirvana Country
              <br />
              Sector 50, Gurgaon, Haryana – 122018
            </address>
          </div>
          <p>
            You may choose to share your identity or report anonymously. All
            disclosures will be handled discreetly.
          </p>
        </PolicySection>

        <PolicySection title="Who This Policy Applies To">
          <p>This policy is applicable to:</p>
          <PolicyList items={applicableGroups} />
        </PolicySection>

        <PolicySection title="Our Commitment to You">
          <PolicyList items={commitments} />
        </PolicySection>

        <PolicySection title="Matters Not Covered Under This Policy">
          <p>The following are not covered under the Whistleblower Policy:</p>
          <PolicyList items={excludedMatters} />
        </PolicySection>

        <PolicySection title="A Culture of Responsibility">
          <p>
            Speaking up helps us protect our people, our partners, and our
            values.
          </p>
          <p>
            If something does not feel right, we encourage you to report it.
          </p>
          <p>Integrity begins with transparency.</p>
        </PolicySection>
      </article>
    </main>
  );
}
