import Image from "next/image";
import type { HomeContent } from "@/content/home";
import { Link } from "@/i18n/navigation";
import { primaryLinkClassName } from "../linkStyles";
import { SectionHeading } from "../SectionHeading";

export function HomeHospitalityServices({
  content,
}: {
  content: HomeContent["hospitalityServices"];
}) {
  return (
    <section
      aria-labelledby="hospitality-services-title"
      className="bg-[#e3e7af] px-5 py-[70px] sm:px-8"
    >
      <div className="content-scroll-reveal mx-auto max-w-[1320px]">
        <SectionHeading
          id="hospitality-services-title"
          overline={content.overline}
          title={content.title}
        />
        <p className="mx-auto mt-5 max-w-3xl text-center text-[clamp(0.96875rem,1.35vw,1.0625rem)] leading-[1.8] text-black">
          {content.description}
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {content.items.map((service) => (
            <a
              className="bg-surface group flex min-h-52 flex-col items-center rounded-[10px] p-8 text-center transition-shadow hover:shadow-xl lg:flex-row lg:items-start lg:text-left"
              href={service.href}
              key={service.title}
            >
              <Image
                alt=""
                aria-hidden="true"
                className="h-16 w-16 object-contain lg:mr-6"
                height={64}
                src={service.icon}
                width={64}
              />
              <div>
                <h3 className="font-display text-brand mt-5 text-[1.3125rem] leading-[1.2] font-normal group-hover:underline lg:mt-0">
                  {service.title}
                </h3>
                <p className="mt-4 text-[0.90625rem] leading-[1.65] text-black">
                  {service.description}
                </p>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            className={primaryLinkClassName}
            href="/hospitality-services/"
          >
            {content.viewMore}
          </Link>
        </div>
      </div>
    </section>
  );
}
