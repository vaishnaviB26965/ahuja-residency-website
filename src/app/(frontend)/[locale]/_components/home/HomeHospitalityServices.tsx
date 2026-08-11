import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { primaryLinkClassName } from "../linkStyles";
import { SectionHeading } from "../SectionHeading";

const hospitalityServices = [
  {
    description:
      "Lime PropCare is an all-in-one solution for residential property management.",
    href: "https://www.limepropcare.com/",
    icon:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/handshake.png",
    title: "LimeProp Care",
  },
  {
    description:
      "Ahuja Rentals offers a smarter alternative—renting high-quality, modern furniture tailored to your needs.",
    href: "http://ahujarentals.com/",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/03/office.png",
    title: "Ahuja Rentals",
  },
  {
    description:
      "Yuhi Hospitality is specially designed for Japanese expatriates and professionals visiting or staying in India.",
    href: "https://www.yuhihospitality.com/",
    icon:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/room-service.png",
    title: "Yuhi Hospitality",
  },
] as const;

export function HomeHospitalityServices() {
  return (
    <section
      aria-labelledby="hospitality-services-title"
      className="bg-[#e3e7af] px-5 py-[70px] sm:px-8"
    >
      <div className="content-scroll-reveal mx-auto max-w-[1320px]">
        <SectionHeading
          id="hospitality-services-title"
          overline="Services"
          title="Providers for Hospitality."
        />
        <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-7 text-black">
          Apart from offering homely, hospitable stays for travelers, we also
          provide additional services to make properties and homes more welcoming!
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {hospitalityServices.map((service) => (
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
                <h3 className="font-display text-brand mt-5 text-xl leading-6 font-normal group-hover:underline lg:mt-0">
                  {service.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-black">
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
            View More
          </Link>
        </div>
      </div>
    </section>
  );
}
