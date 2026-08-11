import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { primaryLinkClassName } from "../linkStyles";
import { SectionHeading } from "../SectionHeading";

export function HomeStayOverview() {
  return (
    <>
      <section
        aria-labelledby="business-case-title"
        className="bg-surface px-5 py-[70px] sm:px-8 lg:py-20"
      >
        <div className="content-scroll-reveal mx-auto grid max-w-[1340px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[1.2/1] overflow-hidden">
            <Image
              alt="The Belaire residences in Gurugram"
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 46vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/03/57288-2-600x500.jpg"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              id="business-case-title"
              overline="The Business Case"
              title="At Ahuja Residences, it’s never business as usual"
            />
            <div className="mt-7 space-y-5 text-base leading-7 text-black lg:italic">
              <p>
                For business travelers, Ahuja Residences offers a complete
                package of productivity-focused facilities.
              </p>
              <p>
                With dedicated <strong>meeting and conference spaces</strong>,{" "}
                <strong>business amenities</strong>, <strong>luxury suites</strong>,
                and the choicest <strong>cafes and eateries</strong>, Ahuja
                Residences provides the perfect place for everything from
                high-powered conferences to intimate dinners.
              </p>
              <p>
                An elegant atmosphere, timeless décor, gracious service, and
                impeccable dining complement the experience. Add to that our
                well-appointed suites, thoughtful concierge services, and
                operational excellence so that you get more than a stay.
              </p>
              <p>You focus on the work – we’ll handle everything else.</p>
            </div>
            <Link
              className={`${primaryLinkClassName} mt-7`}
              href="/hotels/"
            >
              View More
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="service-apartment-advantage-title"
        className="bg-[#e1e7b4] px-5 py-[60px] sm:px-8 lg:py-20"
      >
        <div className="content-scroll-reveal mx-auto grid max-w-[1340px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              id="service-apartment-advantage-title"
              title="The Service Apartment Advantage"
            />
            <div className="mt-6 space-y-5 text-base leading-7 text-black">
              <p>
                Business takes you places, and sometimes for long. But extended
                trips don’t have to mean you lose the comfort of a home.
              </p>
              <p>
                Ahuja Residences’ service apartments provide the perfect stay for
                working, relaxing, and living. Our apartments have everything you
                need to feel at home during your stay.
              </p>
              <p>
                Enjoy amenities like a clubhouse, swimming pool, concierge
                services, and more — along with smart meeting facilities, on-call
                concierge support, reliable connectivity, and understated
                elegance. Our service apartments offer more than just a
                business-friendly stay; they provide a seamless extension of your
                lifestyle.
              </p>
              <p>
                The result? Fewer delays, fewer distractions, and more time for
                what matters most. At Ahuja, we don’t just support business — we
                understand its cadence.
              </p>
            </div>
            <Link
              className={`${primaryLinkClassName} mt-7`}
              href="/service-apartments/"
            >
              View More
            </Link>
          </div>
          <div className="relative aspect-[1.43/1] overflow-hidden lg:order-last">
            <Image
              alt="Entrance to an Ahuja Residences serviced apartment"
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 46vw, calc(100vw - 40px)"
              src="https://ahujaresidences.com/wp-content/uploads/2025/03/Faccade-scaled.jpg"
            />
          </div>
        </div>
      </section>
    </>
  );
}
