import type { Metadata } from "next";
import { ResourceHero } from "../_components/ResourceHero";
import { StayContact } from "../_components/StayContact";
import { apartmentFaqs, hotelFaqs } from "./data";
import type { Faq } from "./data";

export const metadata: Metadata = {
  title: "FAQs - Ahuja Residences",
  description:
    "Answers to common questions about Ahuja Residences hotels and serviced apartments.",
};

function FaqGroup({
  faqs,
  id,
  openFirst = false,
  title,
}: {
  faqs: readonly Faq[];
  id: string;
  openFirst?: boolean;
  title: string;
}) {
  return (
    <section aria-labelledby={`${id}-title`}>
      <h2
        className="font-display mb-3 text-[1.75rem] leading-[1.2] font-normal text-brand sm:text-[2rem]"
        id={`${id}-title`}
      >
        {title}
      </h2>
      <div className="border-t border-[#d5d5ce]">
        {faqs.map((faq, index) => (
          <details
            className="group border-x border-b border-[#d5d5ce] bg-page"
            key={faq.question}
            name={`${id}-faq`}
            open={openFirst && index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 px-2.5 py-2.5 text-base leading-[1.7] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="w-3 shrink-0 text-xl leading-none before:content-['+'] group-open:before:content-['−']" />
              <span>{faq.question}</span>
            </summary>
            <p className="border-t border-[#d5d5ce] p-2.5 text-base leading-[1.7] text-ink">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function FaqsPage() {
  return (
    <main id="main-content">
      <ResourceHero
        heightClassName="h-[378px] nav:h-[340px]"
        image="https://ahujaresidences.com/wp-content/uploads/2025/03/57346-1.jpg"
        title="Frequently Asked Questions"
        titleClassName="text-[1.875rem] leading-[1.3] sm:text-[2.5rem] sm:leading-none"
      />
      <div className="mx-auto max-w-[1340px] space-y-14 px-5 py-[60px] lg:px-0">
        <FaqGroup
          faqs={hotelFaqs}
          id="hotel-suites"
          openFirst
          title="Hotel & Suites"
        />
        <FaqGroup
          faqs={apartmentFaqs}
          id="service-apartments"
          title="Service Apartments"
        />
      </div>
      <StayContact />
    </main>
  );
}
