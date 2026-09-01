import Image from "next/image";
import type { HomeContent } from "@/content/home";
import { Link } from "@/i18n/navigation";
import { primaryLinkClassName } from "../linkStyles";
import { SectionHeading } from "../SectionHeading";

export function HomeStayOverview({
  content,
}: {
  content: HomeContent["stayOverview"];
}) {
  return (
    <>
      <section
        aria-labelledby="business-case-title"
        className="bg-surface px-5 py-[70px] sm:px-8 lg:py-20"
      >
        <div className="content-scroll-reveal mx-auto grid max-w-[1340px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[1.2/1] overflow-hidden">
            <Image
              alt={content.business.imageAlt}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 46vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/03/57288-2-600x500.jpg"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              id="business-case-title"
              overline={content.business.overline}
              title={content.business.title}
            />
            <div className="mt-7 space-y-5 text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-black lg:italic">
              <p>
                {content.business.introduction}
              </p>
              <p>
                {content.business.facilitySegments.map((segment, index) =>
                  segment.emphasis ? (
                    <strong key={index}>{segment.text}</strong>
                  ) : (
                    <span key={index}>{segment.text}</span>
                  ),
                )}
              </p>
              <p>{content.business.experience}</p>
              <p>{content.business.closing}</p>
            </div>
            <Link
              className={`${primaryLinkClassName} mt-7`}
              href="/hotels/"
            >
              {content.business.linkLabel}
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="service-apartment-advantage-title"
        className="bg-[#e1e7b4] px-5 py-[60px] sm:px-8 lg:py-20"
      >
        <div className="content-scroll-reveal mx-auto grid max-w-[1340px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              id="service-apartment-advantage-title"
              title={content.apartments.title}
            />
            <div className="mt-6 space-y-5 text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-black">
              {content.apartments.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link
              className={`${primaryLinkClassName} mt-7`}
              href="/service-apartments/"
            >
              {content.apartments.linkLabel}
            </Link>
          </div>
          <div className="relative aspect-[1.43/1] overflow-hidden lg:order-last">
            <Image
              alt={content.apartments.imageAlt}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 46vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/03/Faccade-scaled.jpg"
            />
          </div>
        </div>
      </section>
    </>
  );
}
