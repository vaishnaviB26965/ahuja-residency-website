import Image from "next/image";
import type { HomeContent } from "@/content/home";
import { SectionHeading } from "../SectionHeading";

export function HomeStayFeatures({
  content,
}: {
  content: HomeContent["stayFeatures"];
}) {
  return (
    <section
      aria-labelledby="stay-features-title"
      className="bg-[#e3e7af] px-5 py-[70px] sm:px-8"
    >
      <div className="content-scroll-reveal mx-auto max-w-[1320px]">
        <SectionHeading
          id="stay-features-title"
          overline={content.overline}
          title={content.title}
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((feature) => (
            <article
              className="bg-surface flex min-h-56 flex-col items-center rounded-[10px] p-8 text-center transition-shadow hover:shadow-xl lg:flex-row lg:items-start lg:text-left"
              key={feature.title}
            >
              <Image
                alt=""
                aria-hidden="true"
                className="h-16 w-16 object-contain lg:mr-6"
                height={87}
                src={feature.icon}
                width={87}
              />
              <div>
                <h3 className="font-display text-brand mt-5 text-[1.3125rem] leading-[1.2] font-normal lg:mt-0">
                  {feature.title}
                </h3>
                <p className="mt-4 text-[0.90625rem] leading-[1.65] text-black">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
