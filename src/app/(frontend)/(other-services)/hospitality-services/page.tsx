import Image from "next/image";
import type { Metadata } from "next";
import { ContactCta } from "../../_components/ContactCta";
import { ServiceFeature } from "../_components/ServiceFeature";
import { ServiceHero } from "../_components/ServiceHero";

export const metadata: Metadata = {
  title: "Hospitality Services | Ahuja Residences",
  description:
    "Turnkey renovation, property maintenance, facilities management, deep cleaning, and tenancy support across Delhi NCR.",
};

const hospitalityServices = [
  {
    cardSize: "min-h-[291px] nav:min-h-[235px] min-[1366px]:min-h-[232px]",
    description:
      "Complete property revamps from premium modular kitchens and washrooms to bespoke marble or engineered flooring.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2026/06/designer.png",
    title: "Turnkey Renovation & Design",
  },
  {
    cardSize: "min-h-[268px] nav:min-h-[235px] min-[1366px]:min-h-[232px]",
    description:
      "Flawless masonry, false ceilings, partition creation, and advanced structural grouting paired with bulletproof waterproofing.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/03/building.png",
    title: "Civil & Structural Works",
  },
  {
    cardSize: "min-h-[291px] nav:min-h-[235px] min-[1366px]:min-h-[232px]",
    description:
      "End-to-end installation and maintenance of centralized, split, or concealed climate control systems for absolute comfort.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/05/sustainable-practices.png",
    title: "HVAC Solutions",
  },
  {
    cardSize: "min-h-[291px] nav:min-h-[232px]",
    description:
      "Comprehensive wiring, modern lighting, and rigorous safety audits to eliminate hazards and prevent fire risks.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2026/06/electric-safety.png",
    title: "Electrical Engineering & Safety",
  },
  {
    cardSize: "min-h-[291px] nav:min-h-[232px]",
    description:
      "Premium installation of modern faucets, sinks, customized shower cubicles, and highly efficient drainage systems.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2026/06/plumbing-1.png",
    title: "End-to-End Plumbing",
  },
  {
    cardSize: "min-h-[287px] nav:min-h-[232px]",
    description:
      "Flawless paint application and precision surface polishing that bring a sophisticated gleam to any space.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2026/06/surface-polishing.png",
    title: "Finishing Touches",
  },
  {
    cardSize: "min-h-[304px] nav:min-h-[259px] min-[1366px]:min-h-[232px]",
    description:
      "Advanced, eco-friendly termite and pest management systems engineered to protect your property long-term.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2026/06/eco-pest-control.png",
    title: "Environmental & Safety Controls",
  },
  {
    cardSize: "min-h-[291px] nav:min-h-[259px] min-[1366px]:min-h-[232px]",
    description:
      "Scientific air quality assessments and advanced indoor climate pollution controls for healthier, breathable environments.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2025/05/air-conditioner.png",
    title: "Air Quality Engineering",
  },
  {
    cardSize: "min-h-[341px] nav:min-h-[259px] min-[1366px]:min-h-[232px]",
    description:
      "Professional deep cleaning alongside managed daily, weekly, or monthly housekeeping routines tailored to your schedule.",
    icon: "https://ahujaresidences.com/wp-content/uploads/2026/06/house-keeping.png",
    title: "Facilities Management & Cleaning",
  },
] as const;

export default function HospitalityServicesPage() {
  return (
    <main id="main-content">
      <ServiceHero largeTitle title="Hospitality Services" />

      <section
        aria-labelledby="lpcs-services-title"
        className="mt-[50px] min-h-[3083px] px-5 pt-[10px] nav:min-h-[988px] nav:px-10 min-[1366px]:min-h-[957px]"
      >
        <div className="text-center">
          <p className="font-display text-brand text-xl leading-none font-normal nav:text-[22px]">
            For Homes &amp; Offices
          </p>
          <h2
            className="font-display text-brand mt-4 text-[30px] leading-[1.1] font-normal nav:mt-5 nav:text-[40px] nav:leading-none"
            id="lpcs-services-title"
          >
            What LPCS Offers
          </h2>
        </div>
        <div className="content-scroll-reveal mx-auto mt-[57px] grid max-w-[1180px] gap-[30px] nav:mt-[60px] nav:grid-cols-3 nav:gap-x-[30px] nav:gap-y-10 nav:px-5 min-[1366px]:max-w-[1340px]">
          {hospitalityServices.map((service) => (
            <article
              className={`flex flex-col items-center justify-center gap-[15px] rounded-[20px] bg-white p-[30px] text-center nav:flex-row nav:items-start nav:justify-start nav:gap-[30px] nav:text-left ${service.cardSize}`}
              key={service.title}
            >
              <Image
                alt=""
                aria-hidden="true"
                className="h-20 w-20 shrink-0 object-contain"
                height={128}
                src={service.icon}
                width={128}
              />
              <div>
                <h3 className="font-display text-brand text-xl leading-tight font-normal">
                  {service.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.6] text-[#333] nav:mt-2 nav:leading-[1.5]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 flex min-h-[180px] items-center justify-center bg-[#e3e7af] px-5 nav:mt-[50px] nav:min-h-[200px] min-[1366px]:min-h-[70px]">
        <h2
          className="font-display text-brand text-center text-[30px] leading-[1.1] font-normal sm:text-[40px]"
          id="asset-management-title"
        >
          Specialized Property &amp; Asset Management
        </h2>
      </section>
      <div aria-labelledby="asset-management-title">
        <ServiceFeature
          background="green"
          image="https://ahujaresidences.com/wp-content/uploads/2025/04/9821-scaled.jpg"
          imageAlt="Well-maintained modern residential interior"
          points={[
            "Routine preventative maintenance schedules to protect the long-term value of your real estate investments.",
            "Rigorous security and structural integrity checks to keep empty assets safe from damage.",
            "Comprehensive indoor cleanliness audits ensure your property stays in move-in condition at all times.",
          ]}
          size="asset-primary"
          title="Property Maintenance & Care"
        />
        <div className="mt-10 nav:mt-[50px] min-[1366px]:mt-px">
          <ServiceFeature
            background="blue"
            image="https://ahujaresidences.com/wp-content/uploads/2025/04/interior-design-concept-sale-home-decorations-furniture-promotions-discounts-it-is-surrounded-by-beds-sofas-armchairs-advertising-spaces-banner-white-background-3d-render-scaled.jpg"
            imageAlt="Furnished home interior under professional management"
            points={[
              "Frictionless collection, tracking, and direct remittance of monthly rental payments from your active tenants.",
              "Timely management of recurring utility bills, electricity charges, and society maintenance fees without delays.",
              "Scheduled property inspections and full exit-management, including deep cleaning, repairs, and fresh paintwork.",
            ]}
            reverse
            size="asset-secondary"
            title="End-to-End Tenancy Management"
          />
        </div>
        <div className="mt-10 nav:mt-[50px] min-[1366px]:mt-px">
          <ServiceFeature
            background="green"
            image="https://ahujaresidences.com/wp-content/uploads/2025/04/13446480_5258235-1-scaled.jpg"
            imageAlt="Tailored home interior supported by property specialists"
            points={[
              "Highly customized property management packages meticulously designed to match your specific financial goals.",
              "Scalable maintenance frameworks that adapt effortlessly to single units or expansive real estate portfolios.",
              "Dedicated expert oversight providing remote owners and NRI clients with absolute operational peace of mind.",
            ]}
            size="asset-tertiary"
            title="Tailored Solutions"
          />
        </div>
      </div>

      <section
        aria-labelledby="hospitality-contact-title"
        className="mt-[50px] px-5 sm:px-10"
      >
        <div className="flex min-h-[90px] flex-col items-center justify-center text-center nav:min-h-[102px]">
          <p className="font-display text-brand text-xl leading-[1.2] font-normal sm:text-[22px]">
            Operational across Delhi NCR
          </p>
          <h2
            className="font-display text-brand mt-3 text-[30px] leading-[1.1] font-normal sm:text-[40px]"
            id="hospitality-contact-title"
          >
            Get in Touch
          </h2>
        </div>
        <div className="content-scroll-reveal mx-auto grid min-h-[620px] max-w-[1180px] gap-5 py-[10px] nav:min-h-[226px] nav:grid-cols-3 min-[1366px]:max-w-[1340px]">
          <ContactCard
            description="Turnkey jobs, maintenance, masonry, electrical, plumbing, paint and polish, and waterproofing."
            href="tel:+919650696920"
            label="Bhanu Pratap: +91 96506 96920"
            size="large"
            title="Turnkey Projects, Renovations & Maintenance"
          />
          <ContactCard
            description="Facilities management, industrial and home deep cleaning, and housekeeping services."
            href="tel:+919650696930"
            label="Sunil Verma: +91 96506 96930"
            size="medium"
            title="Facilities Management & Deep Cleaning"
          />
          <ContactCard
            description="For written requirements, property briefs, and other digital enquiries."
            href="mailto:info@limepropcare.com"
            label="info@limepropcare.com"
            size="small"
            title="Digital Enquiries"
          />
        </div>
      </section>

      <div className="mt-[50px]">
        <ContactCta
          description="Whether you’re setting up a home, managing property from afar, or seeking culturally aligned stays for global teams, Ahuja’s trusted auxiliary services are ready to support you with care, precision, and professionalism."
          title="Let Our Services Do the Heavy Lifting"
          variant="service"
        />
      </div>
    </main>
  );
}

function ContactCard({
  description,
  href,
  label,
  size,
  title,
}: {
  description: string;
  href: string;
  label: string;
  size: "large" | "medium" | "small";
  title: string;
}) {
  return (
    <article
      className={`px-5 py-[25px] text-center nav:min-h-[206px] ${
        size === "large"
          ? "min-h-[233px]"
          : size === "medium"
            ? "min-h-[206px]"
            : "min-h-[121px]"
      }`}
    >
      <h3 className="font-display text-brand text-xl leading-tight font-normal">
        {title}
      </h3>
      <a
        className="text-brand mt-5 block text-lg font-semibold break-words hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        href={href}
      >
        {label}
      </a>
      <p className="mt-4 text-base leading-[1.6] text-[#444]">{description}</p>
    </article>
  );
}
