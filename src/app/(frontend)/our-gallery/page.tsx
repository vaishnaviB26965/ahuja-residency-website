import type { Metadata } from "next";
import { ResourceHero } from "../_components/ResourceHero";
import { StayContact } from "../_components/StayContact";
import { apartmentGallery, hotelGallery } from "./data";
import { GalleryTabs } from "./GalleryTabs";

export const metadata: Metadata = {
  title: "Our Gallery - Ahuja Residences",
  description:
    "Explore Ahuja Residences hotels, suites, and serviced apartments.",
};

export default function GalleryPage() {
  return (
    <main id="main-content">
      <ResourceHero
        heightClassName="h-[340px]"
        image="https://ahujaresidences.com/wp-content/uploads/2025/03/57346-1.jpg"
        title="Our Gallery"
        titleClassName="text-[2.5rem] leading-none"
      />
      <section aria-labelledby="gallery-title" className="px-5 pt-16 lg:px-10 lg:pt-20">
        <h2 className="sr-only" id="gallery-title">
          Our Gallery
        </h2>
        <div className="mx-auto max-w-[1320px]">
          <GalleryTabs
            apartmentImages={apartmentGallery}
            hotelImages={hotelGallery}
          />
        </div>
      </section>
      <StayContact />
    </main>
  );
}
