import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/locales";
import { ProfileCard } from "../../about-us/_components/ProfileCard";
import { ContactCta } from "../../_components/ContactCta";
import { primaryLinkClassName } from "../../_components/linkStyles";
import { ServiceHero } from "../_components/ServiceHero";
import { ServiceLead } from "../_components/ServiceLead";

export const metadata: Metadata = {
  title: "Partner With Us | Ahuja Residences",
  description:
    "Explore hospitality and property-management partnerships with Ahuja Residences, an experienced Indian operator established in 1982.",
};

const differences = [
  {
    description:
      "With over 560+ properties and 2,500+ rooms across major Indian cities, we offer diverse accommodation options tailored to various traveler needs.",
    title: "Extensive Portfolio",
    icon: "portfolio",
  },
  {
    description:
      "Our properties are strategically situated in key urban centers, providing guests with easy access to business hubs and cultural landmarks.",
    title: "Prime Locations",
    icon: "location",
  },
  {
    description:
      "From business hotels to serviced apartments, we offer accommodations that cater to both corporate and leisure travelers.",
    title: "Tailored Experiences",
    icon: "experience",
  },
  {
    description:
      "Our experienced team ensures efficient property management, maximizing profitability and guest satisfaction.",
    title: "Operational Excellence",
    icon: "operations",
  },
  {
    description:
      "We proudly host long-stay Japanese expats for decades, making us a preferred operator among landlords seeking well-mannered, dependable tenants.",
    title: "Strong Brand Reputation",
    icon: "reputation",
  },
] as const;

const differenceIconPaths = {
  experience: "M7 20v-8l5-5 5 5v8M4 20h16M9 14h6M12 7V3M9 4l3-1 3 1",
  location: "M12 21s6-6.2 6-12A6 6 0 0 0 6 9c0 5.8 6 12 6 12Zm0-9.5A2.5 2.5 0 1 0 12 6a2.5 2.5 0 0 0 0 5.5Z",
  operations: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  portfolio: "M4 8h16v12H4V8Zm3 0V5h10v3M8 12h8M8 16h5",
  reputation: "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z",
} as const;

const partnerReasons = [
  {
    cardSize:
      "min-h-[291px] nav:min-h-[303px] min-[1366px]:min-h-[312px]",
    description:
      "Our consistent growth and high occupancy rates reflect our ability to deliver value to partners and guests alike.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/05/training.png",
    title: "Proven Track Record",
  },
  {
    cardSize:
      "min-h-[291px] nav:min-h-[303px] min-[1366px]:min-h-[312px]",
    description:
      "We provide comprehensive support, including staff training, quality control, and efficient management systems, ensuring smooth operations across all properties.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/05/efficiency.png",
    title: "Operational Excellence",
  },
  {
    cardSize:
      "min-h-[322px] nav:min-h-[303px] min-[1366px]:min-h-[312px]",
    description:
      "Our robust marketing strategies and distribution networks enhance property visibility, driving higher bookings and revenue.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/05/distribution.png",
    title: "Marketing and Distribution",
  },
  {
    cardSize:
      "min-h-[291px] nav:min-h-[303px] min-[1366px]:min-h-[312px]",
    description:
      "We prioritize eco-friendly initiatives, aligning with global sustainability goals and appealing to environmentally conscious travelers.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/05/sustainable-practices.png",
    title: "Sustainable Practices",
  },
  {
    cardSize:
      "min-h-[291px] nav:min-h-[303px] min-[1366px]:min-h-[312px]",
    description:
      "We value our partnerships and work closely with property owners to achieve mutual success, fostering long-term relationships built on trust and transparency.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/05/relationships.png",
    title: "Collaborative Approach",
  },
] as const;

const leaders = [
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/05/Rashmi-Ahuja.jpg",
    name: "Mrs. Rashmi Ahuja",
    role: "Chairperson, Ahuja Residences",
  },
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/03/45657.jpg",
    name: "Mr. Jaideep Ahuja",
    role: "Managing Director & CEO",
  },
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/03/98551.jpg",
    name: "Mrs. Kanika Ahuja",
    role: "Director",
  },
] as const;

export default async function PartnerWithUsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return (
    <main id="main-content">
      <ServiceHero title="Partner With Us" />

      <ServiceLead
        label="Ahuja Residences"
        locale={locale}
        title="India’s Trusted Name in Thoughtful Stays"
        variant="partner"
      >
        <p>
          With over 40+ years of dedication, we have become one of India’s
          foremost providers of quality accommodation, serving discerning
          business travelers, long-term residents, and leisure seekers.
        </p>
        <p>
          Today, Ahuja Residences has evolved into a portfolio spanning boutique
          business hotels, premium guesthouses, managed homes, and long-stay
          serviced apartments in Delhi, Gurugram, Noida, Pune, Ahmedabad,
          Chennai, and more—all designed with the perfect balance of comfort,
          functionality, and understated elegance.
        </p>
        <p>
          Our ethos centers around personalized service, attention to detail, and
          creating environments where guests can relax and rejuvenate. We
          prioritize comfort, convenience, and consistency across all our
          properties, ensuring that every stay is memorable.
        </p>
      </ServiceLead>

      <section
        aria-labelledby="ahuja-difference-title"
        className="min-h-[1457px] bg-[#b9d5e8] px-5 py-[60px] nav:mt-[60px] nav:min-h-[700px] nav:px-10 nav:pt-[85px] nav:pb-[35px] min-[1366px]:mt-0 min-[1366px]:min-h-[645px]"
      >
        <div className="content-scroll-reveal mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[40%_60%] lg:gap-0">
          <div className="nav:pr-[50px] min-[1366px]:pr-[100px]">
            <p className="text-brand text-xs uppercase">Ahuja Residences</p>
            <h2
              className="font-display text-brand mt-3 text-[30px] leading-[1.1] font-normal"
              id="ahuja-difference-title"
            >
              The Ahuja Difference
            </h2>
            <DifferenceCard difference={differences[0]} featured />
          </div>
          <div className="grid gap-x-[50px] gap-y-[60px] sm:grid-cols-2 nav:min-h-[580px] nav:pt-10 min-[1366px]:min-h-[525px]">
            {differences.slice(1).map((difference) => (
              <DifferenceCard difference={difference} key={difference.title} />
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="why-partner-title"
        className="px-5 pb-[50px]"
      >
        <h2
          className="font-display flex min-h-[90px] items-center justify-center text-center text-[30px] leading-none font-normal text-black nav:mt-[70px] nav:min-h-[50px] min-[1366px]:mt-[50px]"
          id="why-partner-title"
        >
          Why Partner With Us
        </h2>
        <div className="content-scroll-reveal mx-auto mt-5 grid max-w-[1180px] gap-5 py-[10px] nav:mt-[70px] nav:grid-cols-3 min-[1366px]:mt-[11px] min-[1366px]:max-w-[1340px]">
          {partnerReasons.map((reason) => (
            <article
              className={`bg-[#e3e7af] px-5 py-5 text-center ${reason.cardSize}`}
              key={reason.title}
            >
              <Image
                alt=""
                aria-hidden="true"
                className="mx-auto h-[98px] w-[98px] object-contain"
                height={128}
                src={reason.icon}
                width={128}
              />
              <h3 className="font-display text-brand mt-4 text-[26.24px] leading-[1.15] font-normal">
                {reason.title}
              </h3>
              <p className="mt-2 text-base leading-[1.5] font-medium text-black nav:mt-4 nav:leading-[1.55]">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="partner-leadership-title"
        className="px-5 sm:px-10"
      >
        <div className="flex min-h-[437px] flex-col items-center justify-center nav:min-h-[280px] min-[1366px]:min-h-[165px]">
          <h2
            className="font-display text-brand text-center text-[26.24px] leading-[1.15] font-normal"
            id="partner-leadership-title"
          >
            Meet Our Leadership Team
          </h2>
          <p className="mx-auto mt-5 max-w-[1000px] text-center text-base leading-7 text-[#333]">
            Our leadership team brings decades of experience in hospitality, real
            estate, and guest services. Their understanding of the Indian hospitality
            landscape helps every property under our management uphold the standards
            guests and partners expect.
          </p>
        </div>
        <div className="mx-auto mt-[30px] grid min-h-[1687px] max-w-[1180px] gap-5 py-[10px] nav:mt-5 nav:min-h-[598px] nav:grid-cols-3 nav:gap-0 min-[1366px]:min-h-[652px] min-[1366px]:max-w-[1340px]">
          {leaders.map((leader) => (
            <div
              className="min-h-[542px] nav:min-h-[578px] nav:px-[10px] min-[1366px]:min-h-[632px]"
              key={leader.name}
            >
              <ProfileCard
                actions={
                  <Link className={primaryLinkClassName} href="/about-us/#our_team">
                    Know More
                  </Link>
                }
                imageSizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, calc(100vw - 40px)"
                profile={leader}
              />
            </div>
          ))}
        </div>
      </section>

      <div className="mt-5 nav:mt-20">
        <ContactCta
          description="Behind every exceptional guest experience is a trusted partnership. At Ahuja Residences, we understand both what today’s travelers seek and what tomorrow demands. Join our growing network of partners who trust us to consistently deliver value."
          expertLabel="Interested in partnering? Talk to our Experts"
          title="Let’s Build Something Meaningful Together"
          variant="partner"
        />
      </div>
    </main>
  );
}

function DifferenceCard({
  difference,
  featured = false,
}: {
  difference: (typeof differences)[number];
  featured?: boolean;
}) {
  return (
    <article className={featured ? "mt-[70px]" : ""}>
      <DifferenceIcon name={difference.icon} />
      <h3 className="font-display text-brand mt-4 text-xl leading-tight font-normal">
        {difference.title}
      </h3>
      <p className="mt-3 text-base leading-[1.55] text-[#333]">
        {difference.description}
      </p>
    </article>
  );
}

function DifferenceIcon({ name }: { name: (typeof differences)[number]["icon"] }) {
  return (
    <svg
      aria-hidden="true"
      className="h-14 w-14 text-brand"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d={differenceIconPaths[name]}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.25"
      />
    </svg>
  );
}
