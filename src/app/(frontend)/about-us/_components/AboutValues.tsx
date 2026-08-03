import Image from "next/image";
import { AboutSectionHeading } from "./AboutSectionHeading";

const values = [
  {
    description:
      "Excellence begins with people. At Ahuja Residences, our team is professionally trained, thoroughly vetted, and regularly evaluated to ensure every guest interaction upholds our standards of service, safety, and sensitivity.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/03/teamwork.png",
    title: "Caring & Trained Team Members",
  },
  {
    description:
      '“Cleanliness is next to godliness” is an idea we take to heart at Ahuja Residences. We continuously strive to ensure our premises are consistently kept clean and well maintained.',
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/03/construction.png",
    title: "Commitment to Cleanliness",
  },
  {
    description:
      "Holding ourselves accountable to high ethical and legal standards, Ahuja Residences is committed to acting with integrity in all our relationships – with guests, team members, vendors, community, government agencies, and society at large.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/03/commitment.png",
    title: "Commitment to Integrity",
  },
  {
    description:
      "We believe great hospitality should respect both people and the planet. That’s why our Conscious Living Philosophy brings together sustainable design, clean energy practices, and wellness-first thinking to create spaces that feel good and do good, too.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/03/sustainable.png",
    title: "Environment and Sustainability",
  },
  {
    description:
      "We understand the importance of every rupee spent. Our promise is simple: offer more than what you expect, every time. With thoughtful services, prime locations, and long-stay options tailored to your needs, we deliver comfort, reliability, and quality – without the unnecessary cost.",
    icon:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/value-proposal.png",
    title: "Value For Money",
  },
] as const;

export function AboutValues() {
  return (
    <section
      aria-labelledby="about-values-title"
      className="px-5 pt-[90px] pb-[110px] sm:px-8"
    >
      <AboutSectionHeading id="about-values-title" title="What We Stand For" />

      <div className="mx-auto mt-[70px] grid max-w-[1180px] gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((value) => (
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
