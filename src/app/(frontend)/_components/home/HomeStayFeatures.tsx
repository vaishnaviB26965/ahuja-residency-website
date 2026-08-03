import Image from "next/image";
import { HomeSectionHeading } from "./HomeSectionHeading";

const stayFeatures = [
  {
    description:
      "The ambiance sets a relaxed tone from the moment you step in, creating an atmosphere that feels like a true home.",
    icon:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/writer.png",
    title: "Warm, Personal Spaces",
  },
  {
    description:
      "From laundry and daily newspaper to cable connection and high-speed WiFi, every modern need is dedicatedly taken care of.",
    icon:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/building.png",
    title: "Modern Conveniences",
  },
  {
    description:
      "Each unit includes comfortable furnishings and a fully equipped kitchen, prioritizing ease of use and everyday comfort.",
    icon:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/property.png",
    title: "Home-like Setup",
  },
  {
    description:
      "Our housekeeping and maintenance ensure every room stays pristine, functional, and welcoming.",
    icon:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/customer-service.png",
    title: "Dedicated Service",
  },
  {
    description:
      "Enjoy easy access to top cultural attractions and restaurants, along with an easy commute and connectivity to public transport.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/03/route.png",
    title: "Prime City Locations",
  },
] as const;

export function HomeStayFeatures() {
  return (
    <section
      aria-labelledby="stay-features-title"
      className="bg-[#e3e7af] px-5 py-[70px] sm:px-8"
    >
      <div className="home-scroll-reveal mx-auto max-w-[1320px]">
        <HomeSectionHeading
          id="stay-features-title"
          overline="The thoughtful details"
          title="Features That Make Every Stay Effortless"
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stayFeatures.map((feature) => (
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
                <h3 className="font-display text-brand mt-5 text-xl leading-6 font-normal lg:mt-0">
                  {feature.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-black">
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
