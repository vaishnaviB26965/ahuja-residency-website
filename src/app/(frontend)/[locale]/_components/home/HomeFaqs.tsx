import { Link } from "@/i18n/navigation";
import { primaryLinkClassName } from "../linkStyles";
import { SectionHeading } from "../SectionHeading";

const hotelFaqs = [
  {
    answer:
      "You can cancel or modify your reservation in accordance with the hotel’s cancellation policy as stated during the reservation process. Please call reservations at +91-8899 770770 for assistance with cancellations.",
    question: "What is the Cancellation Policy?",
  },
  {
    answer:
      "Yes. E-invoices need to be requested at the time of reservation or during check-in. Accurate GST details for your enterprise are required to generate an e-invoice at checkout.",
    question: "Can I Get A GST E-Invoice For My Stay?",
  },
  {
    answer:
      "Typical check-in time at Ahuja Residences hotels is 2:00 pm and checkout time is 12:00 noon. Please call reservations at +91-8899 770770 or the hotel directly before arrival to make arrangements.",
    question:
      "How Do I Request An Early Check-In Or Late-Check-Out With The Hotel?",
  },
  {
    answer:
      "Visitors may visit a guest room up to 8:00 pm. Any visitor staying beyond this time must be registered, and extra charges may apply.",
    question: "Can I Have A Visitor In My Room?",
  },
] as const;

const apartmentFaqs = [
  {
    answer:
      "Ahuja Residences offers fully furnished studios, 1–5 BHK apartments, and select penthouses for both short and extended stays.",
    question: "What types of serviced apartments does Ahuja Residences offer?",
  },
  {
    answer:
      "Yes. Fully equipped kitchens, private workspaces, and essential amenities make the apartments suitable for stays of weeks or months.",
    question: "Are the serviced apartments suitable for long-term stays?",
  },
  {
    answer:
      "Yes, regular housekeeping is included. Additional services can also be arranged on request.",
    question: "Do the apartments come with housekeeping services?",
  },
  {
    answer:
      "Yes, secure on-site parking is available at most properties for both short and long-term stays.",
    question: "Is parking available for residents?",
  },
] as const;

export function HomeFaqs() {
  return (
    <section
      aria-labelledby="home-faq-title"
      className="bg-surface px-5 py-[70px] sm:px-8"
    >
      <div className="content-scroll-reveal mx-auto max-w-[1320px]">
        <SectionHeading
          id="home-faq-title"
          overline="FAQ’s"
          title="Ahuja Residences Frequently Asked Questions"
        />
        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-10">
          <FaqGroup faqs={hotelFaqs} title="Hotel & Suites" />
          <FaqGroup faqs={apartmentFaqs} title="Service Apartments" />
        </div>
        <div className="mt-10 text-center">
          <Link className={primaryLinkClassName} href="/faqs/">
            View More
          </Link>
        </div>
      </div>
    </section>
  );
}

function FaqGroup({
  faqs,
  title,
}: {
  faqs: readonly { answer: string; question: string }[];
  title: string;
}) {
  return (
    <div>
      <h3 className="font-display text-brand mb-7 text-center text-3xl font-normal">
        {title}
      </h3>
      <div className="border-x border-t border-[#d7d7d7]">
        {faqs.map((faq, index) => (
          <details
            className="group border-b border-[#d7d7d7]"
            key={faq.question}
            open={index === 0}
          >
            <summary className="flex min-h-12 cursor-pointer items-center px-3 py-3 text-base font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand">
              <span
                aria-hidden="true"
                className="mr-3 text-xl leading-none transition-transform group-open:rotate-45"
              >
                +
              </span>
              {faq.question}
            </summary>
            <p className="border-t border-[#d7d7d7] px-3 py-4 text-base leading-7 text-black">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
