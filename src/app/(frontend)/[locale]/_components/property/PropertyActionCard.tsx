"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import type { PropertyType } from "../../_data/propertyContent";
import { PropertyEnquiryForm } from "./PropertyEnquiryForm";

type Action = "booking" | "enquiry";

export function PropertyActionCard({
  actionMode,
  propertyName,
  propertyType,
}: {
  actionMode: "booking" | "enquiry";
  propertyName: string;
  propertyType: PropertyType;
}) {
  const bookingEnabled = actionMode === "booking";
  const [action, setAction] = useState<Action>(
    bookingEnabled ? "booking" : "enquiry",
  );

  return (
    <aside
      aria-label={`Stay options for ${propertyName}`}
      className="lg:pt-10"
    >
      <div className="border-rule bg-surface overflow-hidden border shadow-[0_10px_35px_rgba(0,0,0,0.09)] lg:sticky lg:top-6">
        <div aria-label="Property actions" className="grid grid-cols-2">
          {bookingEnabled ? (
            <ActionTab
              active={action === "booking"}
              onClick={() => setAction("booking")}
            >
              Book Now
            </ActionTab>
          ) : null}
          <ActionTab
            active={action === "enquiry"}
            fullWidth={!bookingEnabled}
            onClick={() => setAction("enquiry")}
          >
            Enquiry
          </ActionTab>
        </div>

        {bookingEnabled ? (
          <div className={action === "booking" ? "p-6 sm:p-8" : "hidden"}>
            <h2 className="font-display text-brand text-3xl font-normal">
              Book Your Stay
            </h2>
            <p className="text-muted mt-5 leading-7">
              Online availability and booking are not connected in this UI phase.
              Our reservations team can help with current stay options.
            </p>
            <Link
              className="bg-brand mt-7 block rounded-full px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              href="/contact-us/"
            >
              Contact Reservations
            </Link>
          </div>
        ) : null}

        <div className={action === "enquiry" ? "p-6 sm:p-8" : "hidden"}>
          <h2 className="font-display text-brand text-3xl font-normal">
            Enquire About This Property
          </h2>
          <PropertyEnquiryForm
            propertyName={propertyName}
            propertyType={propertyType}
          />
        </div>
      </div>
    </aside>
  );
}

function ActionTab({
  active,
  children,
  fullWidth = false,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  fullWidth?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-pressed={active}
      className={`${fullWidth ? "col-span-2" : ""} cursor-pointer px-4 py-[15px] text-[15px] leading-[17px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand ${active ? "bg-[#00324b] text-white" : "bg-[#f0f0f0] text-brand hover:bg-[#e5e5e5]"}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
