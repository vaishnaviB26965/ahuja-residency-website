import type { Metadata } from "next";
import { ContactCta } from "../../_components/ContactCta";
import { ServiceFeature } from "../_components/ServiceFeature";
import { ServiceHero } from "../_components/ServiceHero";
import { ServiceLead } from "../_components/ServiceLead";

export const metadata: Metadata = {
  title: "Managed Housing | Ahuja Residences",
  description:
    "Fully managed, company-dedicated housing for corporate teams, business travellers, and long-term assignments across India.",
};

export default function ManagedHousingPage() {
  return (
    <main id="main-content">
      <ServiceHero title="Managed Housing" />

      <ServiceLead
        label="Managed Housing"
        title="Managed Housing, Perfected"
        variant="managed"
      >
        <h3 className="font-display text-brand text-[20.49px] leading-[1.2] font-normal">
          Efficient Housing Solutions for Your Business &amp; Team
        </h3>
        <p>
          Ahuja Residences specializes in fully managed, dedicated guest houses
          for companies designed to meet the needs of corporate teams and
          business travelers. These properties are exclusively operated for
          individual organizations, with no shared occupancy by other companies
          or guests.
        </p>
        <p>
          From daily operations to upkeep and hospitality, every aspect is
          managed end-to-end to ensure consistency, privacy, and comfort for the
          assigned teams.
        </p>
      </ServiceLead>

      <div className="mt-10 nav:mt-[50px] min-[1366px]:mt-[60px]">
        <ServiceFeature
          background="green"
          image="https://ahujaresidences.com/wp-content/uploads/2025/04/WhatsApp-Image-2024-07-12-at-12.05.14.jpeg"
          imageAlt="Comfortable shared lounge in a managed Ahuja residence"
          overline="Customized Housing"
          paragraphs={[
            "Ahuja Residences goes beyond just providing accommodation—we ensure your employees feel at home with the highest standards of service. We take care of everything, from fully setting up company-dedicated residences to ensuring ongoing management with 24/7 support.",
            "With Ahuja Residences, you can rest assured that your team’s housing is hassle-free, secure, and perfectly suited to their comfort and productivity.",
          ]}
          size="managed-primary"
          title="Built for Your Team’s Comfort and Productivity"
        />
      </div>

      <div className="mt-10 nav:mt-[50px] min-[1366px]:mt-px">
        <ServiceFeature
          background="blue"
          image="https://ahujaresidences.com/wp-content/uploads/2025/04/Copy-of-1.9-scaled.webp"
          imageAlt="Conference room prepared for a corporate team"
          overline="Short-Term or Long-Term"
          paragraphs={[
            "We understand that your employees need more than just a place to stay. Our managed housing options are carefully customized to fit your specific needs.",
            "Our properties are perfectly furnished with modern amenities, including fast Wi-Fi, kitchenettes, and workspaces. From ensuring smooth check-ins to handling maintenance requests, Ahuja Residences offers comprehensive service management.",
          ]}
          reverse
          size="managed-secondary"
          title="We’ve Got Your Corporate Housing Covered"
        />
      </div>

      <div className="mt-5 lg:mt-[50px]">
        <ContactCta
          description="Whether you’re planning a business trip, a long-term stay, or an event with us, we’re here to make it effortless. From bookings to personalized support—expect clarity, comfort, and complete care at every step."
          title="Let Us Take the Hassle Out"
          variant="service"
        />
      </div>
    </main>
  );
}
