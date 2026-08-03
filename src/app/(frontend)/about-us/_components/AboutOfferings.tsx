import { AboutSectionHeading } from "./AboutSectionHeading";

const offerings = [
  {
    description:
      "Tailored for modern business and leisure travellers, our hotels bring comfort and consistency to every stay.",
    icon: "hotel",
    points: [
      "Strategically located in prime business and cultural districts.",
      "Highly rated on TripAdvisor, Google, and trusted travel platforms.",
      "Exceptional operational standards with superior repeat guest satisfaction.",
    ],
    title: "Hotels",
  },
  {
    description:
      "Flexible and fully managed stays for corporate expats, executives, and senior professionals seeking comfort without compromise.",
    icon: "apartments",
    points: [
      "Dedicated properties across key Indian cities for short and long-term stays.",
      "Cost-effective without sacrificing service quality or personalization.",
      "End-to-end management with deep focus on client-specific needs.",
    ],
    title: "Service Apartments",
  },
  {
    description:
      "Corporate travel requires simplicity, consistency, and flexibility – and our managed housing delivers all three.",
    icon: "housing",
    points: [
      "From compact studios to expansive penthouses in top city neighbourhoods.",
      "Fully furnished with premium appliances, utilities, and elegant design.",
      "Preferred by expats, CXOs, and relocating families for long-term convenience.",
    ],
    title: "Managed Housing",
  },
  {
    description:
      "A refined hospitality experience, thoughtfully crafted for Japanese travellers.",
    icon: "hospitality",
    points: [
      "Japanese-style interiors and culturally attuned services.",
      "Bilingual staff and hospitality protocols tailored to guest preferences.",
      "Home to ‘Asagao’ – our authentic in-house Japanese restaurant.",
    ],
    title: "Japanese Hospitality Services",
  },
] as const;

const offeringIconPaths = {
  apartments: "M5 20V6h14v14M8 9h2m4 0h2M8 13h2m4 0h2M10 20v-3h4v3",
  hospitality:
    "M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 7c.7-3.3 3-5 7-5s6.3 1.7 7 5M18 4v5m-2-2h4",
  hotel:
    "M4 20V8h16v12M7 11h3v3H7v-3Zm7 0h3v3h-3v-3ZM8 20v-3h8v3M3 8l9-4 9 4",
  housing:
    "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6M16 6V3h3v6",
} as const;

export function AboutOfferings() {
  return (
    <section
      aria-labelledby="about-offerings-title"
      className="px-5 py-[90px] sm:px-8"
    >
      <AboutSectionHeading
        id="about-offerings-title"
        title="Different Needs, One Trusted Name"
      />

      <div className="content-scroll-reveal mx-auto mt-[70px] grid max-w-[1180px] gap-8 sm:grid-cols-2">
        {offerings.map((offering) => (
          <article
            className="bg-brand flex min-h-[360px] flex-col items-start rounded-[15px] px-8 py-10 text-left text-white sm:px-10"
            key={offering.title}
          >
            <OfferingIcon name={offering.icon} />
            <h3 className="font-display mt-6 text-[1.65rem] leading-[1.2] font-normal">
              {offering.title}
            </h3>
            <p className="mt-5 text-base leading-7">{offering.description}</p>
            <ul className="mt-6 list-disc space-y-2 pl-5 text-left text-[0.95rem] leading-6 marker:text-white/75">
              {offering.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function OfferingIcon({ name }: { name: (typeof offerings)[number]["icon"] }) {
  return (
    <svg
      aria-hidden="true"
      className="h-[52px] w-[52px]"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d={offeringIconPaths[name]}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}
