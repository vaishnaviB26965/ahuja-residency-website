import Image from "next/image";
import type { AboutContent } from "@/content/about";
import { ActionLink } from "../../_components/Action";
import { AboutSectionHeading } from "./AboutSectionHeading";

export const aboutPromiseImages = {
  apartments:
    "https://ahujaresidences.com/wp-content/uploads/2025/04/dlf-park-place.jpg",
  hotels:
    "https://ahujaresidences.com/wp-content/uploads/2025/03/261A1128.jpg",
} as const;

export function AboutPromise({
  content,
}: {
  content: AboutContent["promise"];
}) {
  return (
    <section
      aria-labelledby="about-promise-title"
      className="px-5 py-[70px] sm:px-8"
    >
      <AboutSectionHeading
        id="about-promise-title"
        title={content.title}
      />

      <div className="content-scroll-reveal mx-auto mt-[70px] max-w-[1180px] space-y-[80px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-10">
          <div className="relative aspect-[1.5/1] overflow-hidden">
            <Image
              alt={content.hotels.imageAlt}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 45vw, calc(100vw - 40px)"
              src={aboutPromiseImages.hotels}
            />
          </div>
          <div className="lg:px-5">
            <h3 className="font-display text-brand text-[2rem] leading-[1.15] font-normal">
              {content.hotels.title}
            </h3>
            <div className="mt-7 space-y-5 text-base leading-[1.7] text-black">
              {content.hotels.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-10">
          <div className="lg:px-5">
            <h3 className="font-display text-brand text-[2rem] leading-[1.15] font-normal">
              {content.apartments.title}
            </h3>
            <div className="mt-7 space-y-5 text-base leading-[1.7] text-black">
              <p className="font-medium">{content.apartments.lead}</p>
              {content.apartments.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <ul className="list-disc space-y-2 pl-5">
                {content.apartments.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p>{content.apartments.closing}</p>
            </div>
            <ActionLink
              className="mt-8"
              href="/service-apartments/"
            >
              {content.apartments.bookNow}
            </ActionLink>
          </div>
          <div className="relative aspect-[1.33/1] overflow-hidden">
            <Image
              alt={content.apartments.imageAlt}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 45vw, calc(100vw - 40px)"
              src={aboutPromiseImages.apartments}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
