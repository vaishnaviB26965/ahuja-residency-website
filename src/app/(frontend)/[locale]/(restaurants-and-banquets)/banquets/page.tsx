import type { Metadata } from "next";
import { CapacityTable } from "../_components/CapacityTable";
import { DiningContact } from "../_components/DiningContact";
import { FeatureSections, type FeatureItem } from "../_components/FeatureSections";
import { VenuePageHero } from "../_components/VenuePageHero";
import { venueCapacityRows } from "../_components/venueCapacity";

export const metadata: Metadata = {
  title: "Banquet Halls in Gurgaon for Weddings & Events | Ahuja Residences",
  description:
    "Host unforgettable celebrations at Ahuja Residences banquet halls in Gurgaon, with elegant venues across Sector 25, Sector 51, and Sector 83.",
};

const banquetVenues = [
  {
    alt: "Oasis Banquet Hall at AIR by Ahuja Residences",
    description: [
      "A pillar-free hall for social gatherings, pre-wedding celebrations, conferences, and corporate events, with adaptable layouts and attentive service.",
    ],
    dimensions: {
      desktopHeight: 439,
      desktopImageHeight: 319,
      desktopImageWidth: 516,
      mobileHeight: 755,
      mobileImageHeight: 216,
      tabletHeight: 958,
      tabletImageHeight: 426,
      tabletImageWidth: 688,
    },
    details: [
      ["Event type", "Social, wedding & corporate"],
      ["Size", "2,000 sq. ft."],
      ["Capacity", "120 floating"],
    ],
    eyebrow: "AIR by Ahuja Residences, Sector 25",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Oasis-Banquet-2-1536x949.png",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Oasis Banquet Hall",
    tone: "sage",
  },
  {
    alt: "Oasis Banquet Hall at AR Suites KLJ Square",
    description: [
      "A graceful indoor venue for social and corporate gatherings in Sector 83, with flexible seating plans and modern event essentials.",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 744,
      mobileImageHeight: 233,
      tabletHeight: 963,
      tabletImageHeight: 459,
      tabletImageWidth: 688,
    },
    details: [
      ["Event type", "Social & corporate"],
      ["Size", "1,500 sq. ft."],
      ["Capacity", "100 people"],
    ],
    eyebrow: "AR Suites KLJ Square, Sector 83",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Conference-hall-4-1536x1024.jpg",
    imageSide: "right",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Oasis Banquet Hall",
    tone: "blue",
  },
  {
    alt: "KLJ Lawns at AR Suites KLJ Square",
    description: [
      "An expansive lawn for large celebrations and corporate gatherings, offering room for expressive décor, flexible staging, and generous guest lists.",
    ],
    dimensions: {
      desktopHeight: 464,
      desktopImageHeight: 344,
      desktopImageWidth: 516,
      mobileHeight: 744,
      mobileImageHeight: 233,
      tabletHeight: 963,
      tabletImageHeight: 459,
      tabletImageWidth: 688,
    },
    details: [
      ["Event type", "Social & corporate"],
      ["Size", "Outdoor lawn"],
      ["Capacity", "500 seated"],
    ],
    eyebrow: "AR Suites KLJ Square, Sector 83",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/1C3A8288h.jpg",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "KLJ Lawns",
    tone: "sage",
  },
  {
    alt: "Oasis Banquet Hall at Ahuja Residency Mayfield Garden",
    description: [
      "A spacious banquet hall for celebrations and business events in Sector 51, supported by considered service and adaptable room configurations.",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 744,
      mobileImageHeight: 233,
      tabletHeight: 963,
      tabletImageHeight: 459,
      tabletImageWidth: 688,
    },
    details: [
      ["Event type", "Social & corporate"],
      ["Size", "2,500 sq. ft."],
      ["Capacity", "150 people"],
    ],
    eyebrow: "Ahuja Residency Mayfield Garden, Sector 51",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/MAYFIELD_OASIS_4-scaled.jpg",
    imageSide: "right",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Oasis Banquet Hall",
    tone: "blue",
  },
] satisfies readonly FeatureItem[];

export default function BanquetsPage() {
  return (
    <main id="main-content">
      <VenuePageHero
        image="https://ahujaresidences.com/wp-content/uploads/2025/01/3-2.png"
        style="banquet"
        title="Banquets"
      />
      <BanquetsIntroduction />
      <FeatureSections
        idPrefix="banquet-venue"
        items={banquetVenues}
        mobileGap
        variant="banquet"
      />
      <CapacityTable rows={venueCapacityRows} />
      <DiningContact
        copy="Tell us what you are celebrating and how many guests you expect. Our events team can help you compare venues, configurations, and practical next steps."
        mobileHeight={944}
        tabletHeight={620}
        phone="+91 9311751847 / 9773796460"
        phoneHref="tel:+919311751847"
        title="Plan a Gathering to Remember"
      />
    </main>
  );
}

function BanquetsIntroduction() {
  return (
    <>
      <section
        aria-labelledby="banquets-introduction-title"
        className="mt-[50px] h-[412px] px-5 text-center sm:h-[202px] nav:h-[182px] nav:px-[50px]"
      >
        <h2
          className="font-display text-brand pt-[10px] text-[2.5rem] leading-none font-normal"
          id="banquets-introduction-title"
        >
          Restaurants &amp; Banquets
        </h2>
        <div className="mx-auto mt-5 max-w-[1340px] space-y-4 text-base leading-[1.7] text-black">
          <p>
            Our pillar-free banquet halls, with their graceful design and modern
            amenities, set the stage for gatherings that leave a lasting impression.
            Featuring sleek design, flawless acoustics, and flexible seating, each
            venue is crafted for memorable celebrations.
          </p>
          <p>
            With careful attention to detail, modern amenities, and warm,
            unobtrusive service, Ahuja Residences ensures that your special moments
            stand out for all the right reasons.
          </p>
        </div>
      </section>
      <section
        aria-labelledby="banquet-halls-title"
        className="mt-[50px] flex h-[250px] items-start justify-center px-5 pt-10 text-center sm:h-[100px] nav:h-[144px] nav:px-10"
      >
        <h2
          className="font-display text-brand text-[2.5rem] leading-none font-normal"
          id="banquet-halls-title"
        >
          Banquet Halls in Gurugram
        </h2>
      </section>
    </>
  );
}
