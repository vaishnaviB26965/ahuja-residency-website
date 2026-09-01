import type { HomeContent } from "@/content/home";
import { Link } from "@/i18n/navigation";
import { primaryLinkClassName } from "../linkStyles";
import { SectionHeading } from "../SectionHeading";

export function HomeFaqs({
  content,
}: {
  content: HomeContent["faqs"];
}) {
  return (
    <section
      aria-labelledby="home-faq-title"
      className="bg-surface px-5 py-[70px] sm:px-8"
    >
      <div className="content-scroll-reveal mx-auto max-w-[1320px]">
        <SectionHeading
          id="home-faq-title"
          overline={content.overline}
          title={content.title}
        />
        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-10">
          {content.groups.map((group) => (
            <FaqGroup
              faqs={group.items}
              key={group.title}
              title={group.title}
            />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link className={primaryLinkClassName} href="/faqs/">
            {content.viewMore}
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
      <h3 className="font-display text-brand mb-7 text-center text-[clamp(1.625rem,3vw,2.375rem)] leading-[1.12] font-light tracking-[-0.01em]">
        {title}
      </h3>
      <div className="border-x border-t border-[#d7d7d7]">
        {faqs.map((faq, index) => (
          <details
            className="group border-b border-[#d7d7d7]"
            key={faq.question}
            open={index === 0}
          >
            <summary className="flex min-h-12 cursor-pointer items-center px-3 py-3 text-[0.96875rem] leading-[1.55] font-semibold text-black focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand">
              <span
                aria-hidden="true"
                className="mr-3 text-xl leading-none transition-transform group-open:rotate-45"
              >
                +
              </span>
              {faq.question}
            </summary>
            <p className="border-t border-[#d7d7d7] px-3 py-4 text-[0.96875rem] leading-[1.75] text-black">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
