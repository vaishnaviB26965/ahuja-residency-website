import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { CapacityTable } from "../_components/CapacityTable";
import { DiningContact } from "../_components/DiningContact";
import { FeatureSections, type FeatureItem } from "../_components/FeatureSections";
import { VenuePageHero } from "../_components/VenuePageHero";
import { venueCapacityRows } from "../_components/venueCapacity";

export const metadata: Metadata = {
  title: "Conference Hall & Conference Rooms in Gurgaon | Ahuja Residences",
  description:
    "Ahuja Residences offers conference halls and conference rooms in Gurgaon, along with corporate housing in Sector 25, Sector 51, and Sector 83 for business travelers and events.",
};

const gurugramMeetingRooms = [
  {
    alt: "Aura meeting room at AIR by Ahuja Residences",
    description: [
      "A flexible smart meeting room for conferences, presentations, workshops, and focused team sessions.",
    ],
    dimensions: {
      desktopHeight: 468,
      desktopImageHeight: 348,
      desktopImageWidth: 516,
      mobileHeight: 747,
      mobileImageHeight: 236,
      tabletHeight: 910,
      tabletImageHeight: 405,
      tabletImageWidth: 600,
    },
    details: [
      ["Event type", "Conferences & meetings"],
      ["Size", "580 sq. ft."],
      ["Capacity", "36 people"],
    ],
    eyebrow: "AIR by Ahuja Residences, Sector 25",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/WhatsApp-Image-2024-09-28-at-1.16.43-PM-1024x691-1.jpeg",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Smart Meeting Room, Aura 1 & 2",
    tone: "sage",
  },
  {
    alt: "Sky Pavilion rooftop event space",
    description: [
      "An open-air rooftop setting for small corporate events and relaxed social gatherings.",
    ],
    dimensions: {
      desktopHeight: 467,
      desktopImageHeight: 347,
      desktopImageWidth: 520,
      mobileHeight: 735,
      mobileImageHeight: 234,
      tabletHeight: 801,
      tabletImageHeight: 297,
      tabletImageWidth: 444,
    },
    details: [
      ["Event type", "Social & corporate"],
      ["Size", "400 sq. ft."],
      ["Capacity", "40 people"],
    ],
    eyebrow: "AIR by Ahuja Residences, Sector 25",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/2M9A2388-cop.jpg",
    imageSide: "right",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Sky Pavilion, Rooftop",
    tone: "blue",
  },
  {
    alt: "Parklane meeting hall in Gurugram",
    description: [
      "A compact, composed meeting hall suited to workshops, reviews, and small corporate gatherings.",
    ],
    dimensions: {
      desktopHeight: 464,
      desktopImageHeight: 344,
      desktopImageWidth: 516,
      mobileHeight: 734,
      mobileImageHeight: 233,
      tabletHeight: 905,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    details: [
      ["Event type", "Social & corporate"],
      ["Size", "350 sq. ft."],
      ["Capacity", "30 people"],
    ],
    eyebrow: "Ahuja Residences Parklane, Sector 26A",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-Copy-of-DSC02575-1536x1024.jpg",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Parklane Meeting Hall",
    tone: "sage",
  },
  {
    alt: "Conference hall at Ahuja Residences Cyber City 2",
    description: [
      "A convenient conference room near Gurugram's business district for presentations and team meetings.",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 764,
      mobileImageHeight: 233,
      tabletHeight: 905,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    details: [
      ["Event type", "Conferences & meetings"],
      ["Size", "300 sq. ft."],
      ["Capacity", "30 people"],
    ],
    eyebrow: "Ahuja Residences Cyber City 2",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/06/Copy-of-DSC05938-1536x1024.jpg",
    imageSide: "right",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Cyber City 2 Conference Hall",
    tone: "blue",
  },
] satisfies readonly FeatureItem[];

const puneMeetingRooms = [
  {
    alt: "Meeting room at AR Suites Jewels Royale in Pune",
    description: [
      "A bright, well-equipped meeting room in Mundhwa for business sessions, presentations, and small conferences.",
    ],
    dimensions: {
      desktopHeight: 468,
      desktopImageHeight: 348,
      desktopImageWidth: 516,
      mobileHeight: 747,
      mobileImageHeight: 236,
      tabletHeight: 910,
      tabletImageHeight: 405,
      tabletImageWidth: 600,
    },
    details: [
      ["Event type", "Conferences & meetings"],
      ["Size", "375 sq. ft."],
      ["Capacity", "30 people"],
    ],
    eyebrow: "AR Suites Jewels Royale, Mundhwa",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/WhatsApp-Image-2024-09-28-at-1.16.43-PM-1024x691-1.jpeg",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Jewels Royale Meeting Room",
    tone: "sage",
  },
] satisfies readonly FeatureItem[];

const delhiMeetingRooms = [
  {
    alt: "Meeting room at Ahuja Residences Sunder Nagar",
    description: [
      "A private central Delhi meeting room near Pragati Maidan and the Supreme Court, suited to focused small-group sessions.",
    ],
    dimensions: {
      desktopHeight: 468,
      desktopImageHeight: 348,
      desktopImageWidth: 516,
      mobileHeight: 747,
      mobileImageHeight: 236,
      tabletHeight: 910,
      tabletImageHeight: 405,
      tabletImageWidth: 600,
    },
    details: [
      ["Event type", "Conferences & meetings"],
      ["Size", "250 sq. ft."],
      ["Capacity", "20 people"],
    ],
    eyebrow: "Ahuja Residences, Sunder Nagar",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/WhatsApp-Image-2024-09-28-at-1.16.43-PM-1024x691-1.jpeg",
    imageSide: "right",
    link: { href: "/contact-us/", label: "Explore More" },
    title: "Sunder Nagar Meeting Room",
    tone: "blue",
  },
] satisfies readonly FeatureItem[];

export default function MeetingsPage() {
  return (
    <main id="main-content">
      <VenuePageHero
        image="https://ahujaresidences.com/wp-content/uploads/2025/01/3-2.png"
        style="meeting"
        title="Meetings & Conferences"
      />
      <MeetingsIntroduction />
      <MeetingLocationHeading
        id="gurugram-meeting-rooms-title"
        tabletHeight={120}
        title="Meeting Rooms in Gurugram"
      />
      <FeatureSections
        idPrefix="gurugram-meeting-room"
        items={gurugramMeetingRooms}
        mobileGap
        variant="meeting"
      />
      <MeetingLocationHeading
        id="pune-meeting-rooms-title"
        tabletHeight={122}
        title="Meeting Rooms in Pune"
      />
      <FeatureSections idPrefix="pune-meeting-room" items={puneMeetingRooms} variant="meeting" />
      <MeetingLocationHeading
        id="delhi-meeting-rooms-title"
        tabletHeight={144}
        title="Meeting Rooms in Central Delhi"
      />
      <FeatureSections idPrefix="delhi-meeting-room" items={delhiMeetingRooms} variant="meeting" />
      <CapacityTable compactMobileTitle rows={venueCapacityRows} />
      <DiningContact
        copy="Whether you are arranging a strategy session, conference, or team gathering, our events team can help with venue selection, room configuration, and on-site details."
        mobileHeight={744}
        tabletHeight={644}
        title="Let Us Take the Hassle Out"
      />
    </main>
  );
}

function MeetingsIntroduction() {
  return (
    <section
      aria-labelledby="meetings-introduction-title"
      className="mt-[50px] h-[388px] px-5 pt-[50px] text-center sm:h-[245px] nav:h-[176px] nav:px-[50px]"
    >
      <h2
        className="font-display text-brand text-[1.875rem] leading-none font-normal uppercase nav:text-[2.5rem]"
        id="meetings-introduction-title"
      >
        The Right Space to Think, Connect, and Decide
      </h2>
      <p className="mx-auto mt-5 max-w-[1340px] text-base leading-[1.7] text-black">
        Great meetings start with the right setting. Our meeting spaces are built for
        momentum, equipped with essential tech, calming aesthetics, and the flexibility
        to adapt to your agenda. Designed for leaders, collaborators, and
        decision-makers, these rooms help you make the most of your time. Because when
        the environment works, people do too.
      </p>
    </section>
  );
}

function MeetingLocationHeading({
  id,
  tabletHeight,
  title,
}: {
  id: string;
  tabletHeight: number;
  title: string;
}) {
  const dimensions = {
    "--meeting-heading-tablet-height": `${tabletHeight}px`,
  } as CSSProperties;

  return (
    <section
      aria-labelledby={id}
      className="mt-[50px] flex h-[186px] items-end justify-center px-5 text-center sm:h-[var(--meeting-heading-tablet-height)] nav:h-[122px] nav:px-10"
      style={dimensions}
    >
      <h2
        className="font-display text-brand text-[1.875rem] leading-none font-normal uppercase nav:text-[2.5rem]"
        id={id}
      >
        {title}
      </h2>
    </section>
  );
}
