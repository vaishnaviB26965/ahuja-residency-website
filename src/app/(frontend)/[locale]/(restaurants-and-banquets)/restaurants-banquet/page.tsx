import type { Metadata } from "next";
import { DiningContact } from "../_components/DiningContact";
import { FeatureSections, type FeatureItem } from "../_components/FeatureSections";
import { ImageCardGrid } from "../_components/ImageCardGrid";
import { TestimonialCarousel } from "../_components/TestimonialCarousel";
import { VenuePageHero } from "../_components/VenuePageHero";

export const metadata: Metadata = {
  title: "Restaurants & banquet - Ahuja Residences",
};

const primeLocations = [
  {
    alt: "Event venue in Gurugram",
    href: "/gurugram/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/0F5A3591d-1.jpg",
    title: "Gurugram",
  },
  {
    alt: "Ahuja Residences venue in New Delhi",
    href: "/new-delhi/",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/5K2A6293f-1.jpg",
    title: "New Delhi",
  },
  {
    alt: "Ahuja Residences venue in Pune",
    href: "/pune/",
    image: "https://ahujaresidences.com/wp-content/uploads/2025/03/pune-1.jpg",
    title: "Pune",
  },
] as const;

const eventTypes = [
  {
    alt: "Conference room prepared for a business event",
    description: [
      "Experience a seamless blend of modern amenities and professional ambience in our conference halls. State-of-the-art audio-visual equipment, high-speed internet, ergonomic seating, and adaptable layouts keep seminars, training sessions, and conferences productive.",
      "A dedicated support team helps every event run smoothly from start to finish.",
    ],
    dimensions: {
      desktopGap: 90,
      desktopHeight: 525,
      desktopImageHeight: 405,
      desktopImageWidth: 600,
      mobileHeight: 929,
      mobileImageHeight: 236,
      tabletHeight: 979,
      tabletImageHeight: 405,
      tabletImageWidth: 600,
    },
    eyebrow: "Conventions & Summits",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/WhatsApp-Image-2024-09-28-at-1.16.43-PM-1024x691-1.jpeg",
    link: { href: "/meetings/", label: "Explore More" },
    title: "Conferences",
    tone: "sage",
  },
  {
    alt: "Corporate meeting space at Ahuja Residences",
    description: [
      "Bring teams together in meeting spaces designed for focus and collaboration. High-definition projectors, conference-call capabilities, reliable internet, and comfortable seating support strategy sessions, quarterly reviews, and team gatherings.",
      "Our facilities and service team keep the practical details out of your agenda.",
    ],
    dimensions: {
      desktopGap: 90,
      desktopHeight: 480,
      desktopImageHeight: 325,
      desktopImageWidth: 488,
      mobileHeight: 927,
      mobileImageHeight: 234,
      tabletHeight: 871,
      tabletImageHeight: 297,
      tabletImageWidth: 444,
    },
    eyebrow: "Business Gatherings",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/2M9A2388-cop.jpg",
    imageSide: "right",
    link: { href: "/meetings/", label: "Explore More" },
    title: "Corporate Meetings",
    tone: "blue",
    mobileImagePosition: "after",
  },
  {
    alt: "Wedding celebration at an Ahuja Residences venue",
    description: [
      "Celebrate every milestone, from intimate engagements and pre-wedding gatherings to the wedding itself, in venues that give each occasion its own character.",
      "Personalised décor, thoughtful catering, and an attentive events team help turn your plans into a celebration that feels unmistakably yours.",
    ],
    dimensions: {
      desktopGap: 90,
      desktopHeight: 534,
      desktopImageHeight: 401,
      desktopImageWidth: 600,
      mobileHeight: 1015,
      mobileImageHeight: 234,
      tabletHeight: 1003,
      tabletImageHeight: 401,
      tabletImageWidth: 600,
    },
    eyebrow: "Memories & Love Stories",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/7a543a9a-48ba-42cd-beec-1f0de40b59f4.jpg",
    link: { href: "/banquets/", label: "Explore More" },
    title: "Pre-Wedding & Wedding Events",
    tone: "sage",
  },
  {
    alt: "Social gathering in an elegant event hall",
    description: [
      "Host parties, reunions, and celebrations in flexible spaces with elegant décor, customisable seating, and catering options tailored to the occasion.",
      "Our team looks after the details so you can spend the day with your guests.",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 899,
      mobileImageHeight: 233,
      tabletHeight: 975,
      tabletImageHeight: 400,
      tabletImageWidth: 600,
    },
    eyebrow: "Celebrations",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/2151481480-768x512-1.jpg",
    imageSide: "right",
    link: { href: "/banquets/", label: "Explore More" },
    title: "Social Gatherings",
    tone: "blue",
    mobileImagePosition: "after",
  },
] satisfies readonly FeatureItem[];

const venueLocations = [
  {
    alt: "Ahuja Residences property in Gurugram",
    description: [
      "Our nine Gurugram venues blend modern amenities with convenient locations and a choice of sophisticated spaces for corporate and social events. Proximity to the airport and attentive on-site support make planning easier for hosts and guests.",
    ],
    dimensions: {
      desktopEndInset: 60,
      desktopGap: 80,
      desktopHeight: 647,
      desktopImageHeight: 527,
      desktopImageWidth: 600,
      mobileHeight: 771,
      mobileImageHeight: 261,
      mobileImageWidth: 298,
      tabletHeight: 734,
      tabletImageHeight: 261,
      tabletImageWidth: 298,
    },
    eyebrow: "09 Venues",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/Front-Faccade.jpg",
    imageSide: "right",
    link: { href: "/gurugram/", label: "Explore More" },
    title: "Gurugram",
    tone: "blue",
    mobileImagePosition: "after",
  },
  {
    alt: "AR Suites Jewels Royale in Pune",
    description: [
      "AR Suites Jewels Royale offers a well-equipped meeting room with sophisticated interiors and a professional atmosphere in Pune. Its comfortable setting supports focused meetings and small conferences.",
    ],
    dimensions: {
      desktopEndInset: 60,
      desktopGap: 80,
      desktopHeight: 520,
      desktopImageHeight: 400,
      desktopImageWidth: 600,
      mobileHeight: 736,
      mobileImageHeight: 198,
      mobileImageWidth: 298,
      tabletHeight: 672,
      tabletImageHeight: 198,
      tabletImageWidth: 298,
    },
    eyebrow: "01 Venue",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/Immage-3.jpg",
    imageSide: "right",
    link: { href: "/pune/", label: "Explore More" },
    title: "Pune",
    tone: "sage",
    mobileImagePosition: "after",
  },
  {
    alt: "Ahuja Residences building in New Delhi",
    description: [
      "Our central New Delhi meeting venue offers an accessible, composed setting close to Pragati Maidan and the Supreme Court, with the essentials for productive small-group sessions.",
    ],
    dimensions: {
      desktopEndInset: 60,
      desktopGap: 80,
      desktopHeight: 520,
      desktopImageHeight: 400,
      desktopImageWidth: 600,
      mobileHeight: 708,
      mobileImageHeight: 198,
      mobileImageWidth: 298,
      tabletHeight: 671,
      tabletImageHeight: 198,
      tabletImageWidth: 298,
    },
    eyebrow: "01 Venue",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/03/building-2.jpg",
    imageSide: "right",
    link: { href: "/new-delhi/", label: "Explore More" },
    title: "New Delhi",
    tone: "blue",
    mobileImagePosition: "after",
  },
] satisfies readonly FeatureItem[];

const testimonials = [
  {
    name: "Pranavi Jha",
    quote:
      "Air by Ahuja was a delight to stay in. Very clean and hygienic, with sustainability built into the design. The restaurant is lovely and the staff is welcoming and attentive.",
  },
  {
    name: "Dayashanker Thakur",
    quote:
      "A very nice boutique hotel with brand-new rooms and a convenient location for doing business in Gurugram. Good service—keep it up.",
  },
  {
    name: "Abhijit Basu",
    quote:
      "The rooms are comfortable and spacious, the in-room dining is good and appropriately priced, and the staff is well-mannered and kind.",
  },
] as const;

export default function RestaurantsBanquetsPage() {
  return (
    <main id="main-content">
      <VenuePageHero
        image="https://ahujaresidences.com/wp-content/uploads/2025/01/3-2.png"
        style="landing"
        title="Restaurants & Banquets"
      />
      <RestaurantsStory />
      <ImageCardGrid cards={primeLocations} id="prime-locations-title" title="Our Prime Locations" />
      <FeatureSections idPrefix="event-type" items={eventTypes} mobileGap />
      <TestimonialCarousel testimonials={testimonials} />
      <FeatureSections idPrefix="venue-location" items={venueLocations} mobileGap />
      <div aria-hidden="true" className="h-5 sm:hidden" />
      <DiningContact
        copy="Whether you are planning a conference, a celebration, or a private meal, our team can help you choose the right venue and shape the details around your event."
        mobileHeight={1071}
        tabletHeight={698}
        title="Let’s Make Your Next Event Effortless"
      />
    </main>
  );
}

function RestaurantsStory() {
  return (
    <section
      aria-labelledby="restaurants-story-title"
      className="mx-auto mt-[100px] h-[791px] px-5 sm:h-[908px] nav:mt-[50px] nav:h-[517px] nav:max-w-[1440px] nav:px-[50px]"
    >
      <h2 className="font-display text-brand text-center text-[1.875rem] leading-none font-normal">
        Our Story
      </h2>
      <div className="mt-[60px] nav:mt-10 nav:grid nav:grid-cols-[600px_660px] nav:justify-between">
        <div className="text-center nav:pt-[70px] nav:text-left">
          <h3
            className="font-display text-brand text-[1.875rem] leading-none font-normal uppercase"
            id="restaurants-story-title"
          >
            Ahuja Residences Meetings &amp; Banquets
          </h3>
          <div className="mt-5 space-y-4 text-base leading-[1.7] text-black">
            <p>
              Ahuja Residences brings together an array of venues for banquets and
              meetings in prime locations across Gurugram, Pune, and New Delhi. We
              are committed to creating unforgettable social gatherings and
              effortless corporate meetings.
            </p>
            <p>
              Every moment is made more special with culinary experiences prepared
              by our chefs and hospitality that keeps the occasion flowing.
            </p>
          </div>
        </div>
        <video
          aria-hidden="true"
          autoPlay
          className="mt-10 h-[197px] w-full object-cover nav:mt-0 nav:h-[371px] nav:w-[660px]"
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source
            src="https://ahujaresidences.com/wp-content/uploads/2025/03/video-ahuja-final-v.mp4"
            type="video/mp4"
          />
        </video>
      </div>
    </section>
  );
}
