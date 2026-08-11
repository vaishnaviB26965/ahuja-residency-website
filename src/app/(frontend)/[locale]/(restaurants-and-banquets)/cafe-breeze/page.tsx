import type { Metadata } from "next";
import { CenteredIntroSection } from "../_components/CenteredIntroSection";
import { DiningContact } from "../_components/DiningContact";
import { FeatureSections, type FeatureItem } from "../_components/FeatureSections";
import { VenuePageHero } from "../_components/VenuePageHero";

export const metadata: Metadata = {
  title: "Good Cafes & Coffee Shops in Gurgaon | Ahuja Residences",
  description:
    "Wonderful coffee shops and cafés near Ahuja Residences Gurgaon offer cozy settings and convenient access to popular dining and leisure spots.",
};

const cafeFeatures = [
  {
    alt: "Warm, airy dining room at Café Breeze",
    description: [
      "Café Breeze is a peaceful hideaway where wholesome food and heartfelt hospitality come together. With intimate seating, it is personal by design—ideal for long brunches, quiet dinners, and everything in between.",
      "Soft lighting, airy spaces, and courteous service make it an everyday go-to as well as a once-in-a-while indulgence.",
    ],
    dimensions: {
      desktopHeight: 570,
      desktopImageHeight: 450,
      desktopImageWidth: 524,
      mobileHeight: 967,
      mobileImageHeight: 200,
      tabletHeight: 992,
      tabletImageHeight: 350,
      tabletImageWidth: 600,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/2M9A5747-copy-1-1536x987.webp",
    link: { href: "tel:+919311751847", label: "Book Your Table Now" },
    title: "A Café That Feels Like a Warm Hug",
    tone: "sage",
    tabletImagePosition: "after",
  },
  {
    alt: "Café Breeze at AIR by Ahuja Residences",
    description: [
      "Within the serene ambience of AIR by Ahuja Residences, Café Breeze offers a cosy retreat with Indian, Chinese, and Continental favourites for breakfast, lunch, and dinner.",
      "Themed dinners and weekend chef specials bring something new to the table throughout the week.",
    ],
    dimensions: {
      desktopHeight: 599,
      desktopImageHeight: 400,
      desktopImageWidth: 524,
      mobileHeight: 945,
      mobileImageHeight: 200,
      tabletHeight: 1034,
      tabletImageHeight: 350,
      tabletImageWidth: 600,
    },
    details: [["Hours", "7:30 AM – 10:30 PM"]],
    eyebrow: "Sector 25, Sarhol, Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-21-1536x1024.webp",
    imageSide: "right",
    link: { href: "tel:+919311751847", label: "Book Your Table Now" },
    title: "Café Breeze — AIR by Ahuja Residences",
    tone: "blue",
  },
  {
    alt: "Café Breeze at Ahuja Residences Mayfield Garden",
    description: [
      "This cosy restaurant pairs comforting favourites with an exciting mix of Indian, Chinese, and Continental flavours, including vegan and gluten-free options.",
      "Weekly themed dinners and chef specials make it an easy choice for any occasion.",
    ],
    dimensions: {
      desktopHeight: 562,
      desktopImageHeight: 400,
      desktopImageWidth: 524,
      mobileHeight: 996,
      mobileImageHeight: 200,
      tabletHeight: 1024.5,
      tabletImageHeight: 350,
      tabletImageWidth: 600,
    },
    details: [["Hours", "7:30 AM – 10:30 PM"]],
    eyebrow: "Sector 51, Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/261A0933-1-1536x1046.webp",
    link: { href: "tel:+919311751847", label: "Book Your Table Now" },
    title: "Café Breeze — Ahuja Residences Mayfield Garden",
    tone: "sage",
    tabletImagePosition: "after",
  },
  {
    alt: "Wide view of Café Breeze at AR Suites KLJ Square",
    description: [
      "Café Breeze at AR Suites KLJ Square focuses on fresh ingredients and balanced flavours. From hearty meals to light bites, its diverse menu includes vegan and gluten-free choices throughout the day.",
    ],
    dimensions: {
      desktopHeight: 520,
      desktopImageHeight: 400,
      desktopImageWidth: 524,
      mobileHeight: 912,
      mobileImageHeight: 200,
      tabletHeight: 936,
      tabletImageHeight: 350,
      tabletImageWidth: 600,
    },
    details: [["Hours", "7:30 AM – 10:30 PM"]],
    eyebrow: "NH-8, Sector 83, Gurugram",
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Cafe-breeze-wide-view-3-scaled.jpg",
    imageSide: "right",
    link: { href: "tel:+919311751847", label: "Book Your Table Now" },
    title: "Café Breeze — AR Suites KLJ Square",
    tone: "blue",
  },
] satisfies readonly FeatureItem[];

const cafeMenu = [
  {
    alt: "Café Breeze dishes prepared for all-day dining",
    description: [
      "Indian mains & street-style starters",
      "Chinese bowls & stir-fried favorites",
      "Continental grills & baked delights",
      "Fresh juices, craft beverages, and desserts",
      "Vegan & gluten-free options available",
    ],
    dimensions: {
      desktopHeight: 469,
      desktopImageHeight: 349,
      desktopImageWidth: 524,
      mobileHeight: 713,
      mobileImageHeight: 233,
      tabletHeight: 850,
      tabletImageHeight: 386,
      tabletImageWidth: 580,
    },
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-2.6-1-1024x682.webp",
    title: "Flavours That Travel. Comfort That Stays.",
    tone: "sage",
  },
] satisfies readonly FeatureItem[];

export default function CafeBreezePage() {
  return (
    <main id="main-content">
      <VenuePageHero
        image="https://ahujaresidences.com/wp-content/uploads/2025/01/3-2.png"
        style="dining"
        title="Cafe Breeze - All Day Dining Restaurant"
      />
      <CenteredIntroSection
        eyebrow="For Every Palate"
        heights={{ desktop: 268, mobile: 281, tablet: 280 }}
        id="cafe-breeze-introduction-title"
        title="Café Breeze"
      >
        <p>
          Indulge in authentic, diverse cuisines with vegan and gluten-free options,
          served with thoughtful hospitality from breakfast through dinner.
        </p>
      </CenteredIntroSection>
      <FeatureSections idPrefix="cafe-feature" items={cafeFeatures.slice(0, 1)} />
      <CenteredIntroSection
        eyebrow="Three Gurugram Addresses"
        heights={{ desktop: 140, mobile: 150, tablet: 160 }}
        id="cafe-locations-title"
        spacing="compact"
        title="Our Locations"
      >
        <p>
          Find the same easy-going Café Breeze welcome in Sector 25, Sector 51, and
          Sector 83.
        </p>
      </CenteredIntroSection>
      <FeatureSections idPrefix="cafe-location" items={cafeFeatures.slice(1)} mobileGap />
      <div aria-hidden="true" className="h-10 sm:h-[50px] nav:hidden" />
      <FeatureSections idPrefix="cafe-menu" items={cafeMenu} />
      <div aria-hidden="true" className="hidden h-10 nav:block" />
      <CafeReservationNotice />
      <div aria-hidden="true" className="hidden h-10 nav:block" />
      <CafeLocationsPanel />
      <DiningContact
        copy="Whether it is a themed brunch, an acoustic evening, or a relaxed meal with family, Café Breeze is your place to unwind."
        mobileHeight={714}
        phone="+91 9311751847 / 9773796460"
        phoneHref="tel:+919311751847"
        tabletHeight={652}
        title="A Place You’ll Always Come Back To"
      />
    </main>
  );
}

const cafeLocationLinks = [
  {
    address: "Sector 25, Gurugram, Sarhol, Haryana",
    href: "https://maps.google.com/?q=Cafe+Breeze+Air+by+Ahuja+Residences",
    title: "Café Breeze — AIR by Ahuja Residences",
  },
  {
    address: "Sector 51, Gurugram, Haryana",
    href: "https://maps.google.com/?q=Cafe+Breeze+Ahuja+Residences+Mayfield+Garden",
    title: "Café Breeze — Ahuja Residences Mayfield Garden",
  },
  {
    address: "NH-8, Sector 83, Gurugram, Haryana",
    href: "https://maps.google.com/?q=Cafe+Breeze+AR+Suites+KLJ+Square+Gurugram",
    title: "Café Breeze — AR Suites KLJ Square",
  },
] as const;

function CafeReservationNotice() {
  return (
    <section
      aria-labelledby="cafe-reservation-title"
      className="flex h-[691px] items-center justify-center px-5 text-center sm:h-[840px] nav:h-[610px] nav:px-[50px]"
    >
      <div className="max-w-2xl">
        <p className="font-display text-brand text-sm uppercase">Table Reservations</p>
        <h2
          className="font-display text-brand mt-4 text-[1.875rem] leading-none font-normal nav:text-[2.5rem]"
          id="cafe-reservation-title"
        >
          Plan Your Next Café Breeze Visit
        </h2>
        <p className="mt-6 text-base leading-[1.7] text-black">
          Online table reservations are being connected to the local booking journey.
          Until then, our restaurant team can confirm your table directly by phone.
        </p>
        <a
          className="font-display bg-brand mt-8 inline-flex min-h-[56px] items-center justify-center rounded-[25px] px-10 text-sm uppercase text-white hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          href="tel:+919311751847"
        >
          Book Your Table Now
        </a>
      </div>
    </section>
  );
}

function CafeLocationsPanel() {
  return (
    <section aria-label="Café Breeze locations" className="h-[1238px] bg-panel-blue sm:h-[320px] nav:h-[426px]">
      <div className="grid h-[278px] px-5 py-6 sm:h-[106px] sm:grid-cols-3 sm:gap-5 sm:px-10 sm:py-5 nav:px-[50px]">
        {cafeLocationLinks.map((location) => (
          <div key={location.title}>
            <p className="font-display text-brand text-base leading-tight">{location.title}</p>
            <p className="mt-2 text-sm leading-5 text-black">{location.address}</p>
          </div>
        ))}
      </div>
      <div className="grid h-[960px] gap-5 px-5 pb-5 sm:h-[214px] sm:grid-cols-3 sm:px-10 nav:h-[320px] nav:px-[50px]">
        {cafeLocationLinks.map((location) => (
          <a
            className="font-display text-brand flex h-[300px] items-center justify-center bg-white/55 px-8 text-center text-xl transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:h-[194px] nav:h-[300px]"
            href={location.href}
            key={location.href}
            rel="noreferrer"
            target="_blank"
          >
            View {location.title} on Google Maps
          </a>
        ))}
      </div>
    </section>
  );
}
