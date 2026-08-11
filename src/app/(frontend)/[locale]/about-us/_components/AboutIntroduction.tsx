import Image from "next/image";
import { AnimatedStatistics } from "../../_components/AnimatedStatistics";
import { AboutSectionHeading } from "./AboutSectionHeading";

const overviewStatistics = [
  { label: "Rooms", value: 2_500 },
  { label: "Indian Cities", value: 10 },
  { label: "Years of Service", value: 40 },
] as const;

export function AboutIntroduction() {
  return (
    <>
      <section
        aria-labelledby="about-overview-title"
        className="px-5 pt-[68px] sm:px-8"
        id="overview"
      >
        <AboutSectionHeading
          id="about-overview-title"
          overline="Welcome to Ahuja Residences"
          title="India’s Trusted Name in Boutique Hospitality"
        />

        <div className="content-scroll-reveal mx-auto mt-[70px] grid max-w-[1180px] items-start gap-10 pb-[70px] lg:grid-cols-2 lg:gap-10">
          <div className="relative aspect-[1.14/1] overflow-hidden">
            <Image
              alt="Ahuja Residences boutique hotel exterior"
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 45vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/03/Front-Faccade.jpg"
            />
          </div>

          <div className="lg:px-5 lg:py-5">
            <p className="text-brand text-xs uppercase before:mr-2 before:inline-block before:h-2 before:w-2 before:rounded-full before:bg-[#dce1e3]">
              About
            </p>
            <h3 className="font-display text-brand mt-4 text-[2rem] leading-[1.15] font-normal sm:text-[2.4rem]">
              Ahuja Residences
            </h3>
            <div className="mt-7 space-y-5 text-base leading-[1.7] text-black">
              <p>
                Founded in 1982 by Rashmi Ahuja, Ahuja Residences began with a
                vision for thoughtful hospitality. Now led by Managing Director
                Jaideep Ahuja, it has grown into one of India’s most trusted names
                in boutique hotels, serviced apartments, and managed stays across
                major cities.
              </p>
              <p>
                Ahuja Residences began as a warm and welcoming bed-and-breakfast
                in South Delhi and has since grown into a full-spectrum
                hospitality brand, trusted by corporates, expats, and families
                across India.
              </p>
              <p>Still family-run, still deeply rooted in human connection.</p>
              <p>
                Our spaces balance aesthetics with functionality, and our team
                delivers service with sincerity. Ahuja isn’t just about providing
                quality stays. We’re more about people, purpose, and the peace of
                feeling at home – anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Ahuja Residences at a glance">
        <AnimatedStatistics statistics={overviewStatistics} />
      </section>
    </>
  );
}
