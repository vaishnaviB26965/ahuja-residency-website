import Image from "next/image";
import Link from "next/link";
import { primaryLinkClassName } from "../../_components/SectionHeading";
import { AboutSectionHeading } from "./AboutSectionHeading";

export function AboutPromise() {
  return (
    <section
      aria-labelledby="about-promise-title"
      className="px-5 py-[70px] sm:px-8"
    >
      <AboutSectionHeading
        id="about-promise-title"
        title="Ahuja Residences Promise"
      />

      <div className="content-scroll-reveal mx-auto mt-[70px] max-w-[1180px] space-y-[80px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-10">
          <div className="relative aspect-[1.5/1] overflow-hidden">
            <Image
              alt="Balcony seating at an Ahuja Residences hotel"
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 45vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/03/261A1128.jpg"
            />
          </div>
          <div className="lg:px-5">
            <h3 className="font-display text-brand text-[2rem] leading-[1.15] font-normal">
              Hotels &amp; Suites
            </h3>
            <div className="mt-7 space-y-5 text-base leading-[1.7] text-black">
              <p>
                Ahuja Residences Hotels &amp; Suites serve the modern traveler
                with thoughtfully located, well-designed spaces in key business
                and cultural districts. Our properties feature aesthetically
                curated interiors, essential business amenities, and personalized
                hospitality – all within easy reach of major offices, metro
                stations, airports, and attractions.
              </p>
              <p>
                Located in prime business districts and vibrant city hubs, every
                Ahuja Residency hotel is designed with the comfort of business
                travellers and weekend wanderers in mind, offering high-speed
                connectivity, calm interiors, and thoughtful service.
              </p>
            </div>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-10">
          <div className="lg:px-5">
            <h3 className="font-display text-brand text-[2rem] leading-[1.15] font-normal">
              Service Apartments
            </h3>
            <div className="mt-7 space-y-5 text-base leading-[1.7] text-black">
              <p className="font-medium">
                Accommodations with the Comforts of Home and the Service of a
                Hotel.
              </p>
              <p>
                Extended stays don’t have to feel unfamiliar. Our service
                apartments are designed for those who stay longer and expect
                more. Whether you’re relocating, managing a project, or settling
                into a city for a few months, we offer fully furnished apartments
                that let you live and work effortlessly.
              </p>
              <p>
                Spread across strategic locations in Delhi, Gurugram, Noida,
                Pune, Neemrana, and Ahmedabad, the portfolio includes a wide range
                of apartment formats – from studio units to four-bedroom layouts
                and penthouses.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Over 15 properties across Delhi, Gurugram, Noida, Pune,
                  Ahmedabad &amp; more
                </li>
                <li>
                  Premium furniture, full kitchens, smart utilities &amp; elegant
                  interiors
                </li>
                <li>
                  Personalized support for long stays, projects &amp; executive
                  housing
                </li>
              </ul>
              <p>
                Live. Work. Unwind. Ahuja Residences gives you the space to do it
                all – comfortably.
              </p>
            </div>
            <Link
              className={`${primaryLinkClassName} mt-8`}
              href="/service-apartments/"
            >
              Book Now
            </Link>
          </div>
          <div className="relative aspect-[1.33/1] overflow-hidden">
            <Image
              alt="Ahuja Residences serviced apartment"
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 45vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/04/dlf-park-place.jpg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
