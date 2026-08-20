import Image from "next/image";
import type { AboutContent } from "@/content/about";
import { AboutSectionHeading } from "./AboutSectionHeading";

export function AboutValues({
  content,
}: {
  content: AboutContent["values"];
}) {
  return (
    <section
      aria-labelledby="about-values-title"
      className="px-5 pt-[90px] pb-[110px] sm:px-8"
    >
      <AboutSectionHeading id="about-values-title" title={content.title} />

      <div className="mx-auto mt-[70px] grid max-w-[1180px] gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {content.items.map((value) => (
          <article
            className="content-scroll-reveal flex min-h-[320px] flex-col justify-center bg-[#e1e7b4] px-8 py-10 text-center"
            key={value.title}
          >
            <Image
              alt=""
              aria-hidden="true"
              className="mx-auto h-16 w-16 object-contain"
              height={64}
              src={value.icon}
              width={64}
            />
            <h3 className="font-display text-brand mt-6 text-[1.65rem] leading-[1.2] font-normal">
              {value.title}
            </h3>
            <p className="mt-6 text-base leading-[1.7] text-black">
              {value.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
