import type { Metadata } from "next";
import Image from "next/image";
import { ResourceHero } from "../_components/ResourceHero";
import { SectionHeading } from "../_components/SectionHeading";
import { StayContact } from "../_components/StayContact";

export const metadata: Metadata = {
  title: "Testimonials - Ahuja Residences",
  description: "Read what guests say about staying with Ahuja Residences.",
};

const testimonials = [
  {
    author: "Stakshi Taryon",
    location: "Gurugram",
    quote:
      "Air by ahuja is really a nice boutique hotel. Rooms were very clean. Staff was very polite. The amenties and alexa feature provided in the room was superb n kept us entertained. The food was also too good. The air quality maintained in the hotel was also impressive. Only thing i think which can b improved is d space of parking area. This will improve the experience of guest.",
  },
  {
    author: "Rabina",
    location: "Pune",
    quote:
      "Very nice place with beautiful ambiance, great staff and service. The rooms are spacious and can accommodate up to 2-3 people per room. You can have a wonderful time here with family and friends. Food is also really good. A ten on ten place to chill and have a weekend getaway with friends at very affordable prices.",
  },
  {
    author: "Sivaraj",
    location: "Gurugram",
    quote:
      "Value for Money. Hygienic & tasty food. Clean & Neat maintenance. Location wise also good. I would strongly recommend this hotel.. Staffs were co-operative. Food service is fast.. Peaceful & Quiet Good",
  },
  {
    author: "Anushka",
    location: "Gurugram",
    quote:
      "Great stay, very neat and clean, courteous staff The property is decent with big rooms and common areas, and the service was very good. DLF Phase 2 location makes it closer to all companies in Phase 4, Phase 4 is at a walkable distance. The rooms are neat and clean, the food is delicious, and the staff is courteous.",
  },
  {
    author: "Mohit Joshi",
    location: "Gurugram",
    quote:
      "Room services are good & nice to spend good time with your family & friends. I stayed here for 15 days due to some business reasons. It was a nice experience. Breakfast will be complimentary. The nearest Metro is Sikandarpur & you can have your cab. you can also take help from Hotel representative to arrange your travel.",
  },
  {
    author: "Avijit Das Patnaik",
    location: ".",
    quote:
      "Had a lovely staycation at AR Fontana Suites. It’s a good business hotel but we opted for the 2bhk for family stay. The staff make you feel at home. Manager Anwar gave me a good rate. Meen Thapa at reception was warm and cordial and we had some great experience with Harish at the restaurant. Meen at reception always offered us late checkout complimentary.",
  },
] as const;

export default function TestimonialsPage() {
  return (
    <main id="main-content">
      <ResourceHero
        heightClassName="h-[310px] nav:h-[400px]"
        image="https://ahujaresidences.com/wp-content/uploads/2025/02/testimonial-banner.jpg"
        overlayClassName="bg-black/10"
        title="Testimonials"
        titleClassName="text-[3.125rem] leading-none"
      />
      <section aria-labelledby="testimonials-title" className="px-5 py-[15px] sm:px-8 lg:px-[50px] lg:py-[60px]">
        <div className="mx-auto grid max-w-[1340px] gap-5 lg:grid-cols-[2fr_1fr] lg:items-start xl:grid-cols-[864px_433px]">
          <div className="lg:pt-2.5">
            <div className="lg:px-12">
              <SectionHeading
                align="left"
                id="testimonials-title"
                overline="Our Testimonials"
                title="What Customers Say About Ahuja Residences"
              />
            </div>
            <div className="mt-[50px] space-y-0">
              {testimonials.map((testimonial) => (
                <figure
                  className="content-scroll-reveal px-[30px] py-10 xl:min-h-[300px]"
                  key={testimonial.author}
                >
                  <blockquote className="font-display text-center text-xl leading-[1.2] text-ink">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-center">
                    <strong className="block text-lg font-medium text-brand">
                      {testimonial.author}
                    </strong>
                    <span className="mt-1 block text-sm text-muted">
                      {testimonial.location}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="relative aspect-[433/599] overflow-hidden">
            <Image
              alt=""
              className="object-cover"
              fill
              sizes="(min-width: 80rem) 433px, (min-width: 64rem) 32vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/05/Untitledx-1.jpg"
            />
          </div>
        </div>
      </section>
      <StayContact />
    </main>
  );
}
