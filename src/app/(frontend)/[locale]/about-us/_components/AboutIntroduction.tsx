import Image from "next/image";
import type { AboutContent } from "@/content/about";
import type { Locale } from "@/i18n/locales";
import { AnimatedStatistics } from "../../_components/AnimatedStatistics";
import { AboutSectionHeading } from "./AboutSectionHeading";

export function AboutIntroduction({
  content,
  locale,
}: {
  content: AboutContent["introduction"];
  locale: Locale;
}) {
  return (
    <>
      <section
        aria-labelledby="about-overview-title"
        className="px-5 pt-[68px] sm:px-8"
        id="overview"
      >
        <AboutSectionHeading
          id="about-overview-title"
          overline={content.overline}
          title={content.title}
        />

        <div className="content-scroll-reveal mx-auto mt-[70px] grid max-w-[1180px] items-start gap-10 pb-[70px] lg:grid-cols-2 lg:gap-10">
          <div className="relative aspect-[1.14/1] overflow-hidden">
            <Image
              alt={content.imageAlt}
              className="object-cover"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 45vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/03/Front-Faccade.jpg"
            />
          </div>

          <div className="lg:px-5 lg:py-5">
            <p className="text-brand text-xs uppercase before:mr-2 before:inline-block before:h-2 before:w-2 before:rounded-full before:bg-[#dce1e3]">
              {content.label}
            </p>
            <h3 className="font-display text-brand mt-4 text-[2rem] leading-[1.15] font-normal sm:text-[2.4rem]">
              {content.brandName}
            </h3>
            <div className="mt-7 space-y-5 text-base leading-[1.7] text-black">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label={content.statisticsAriaLabel}>
        <AnimatedStatistics
          numberLocale={locale}
          statistics={content.statistics}
          valueSuffix={content.valueSuffix}
        />
      </section>
    </>
  );
}
