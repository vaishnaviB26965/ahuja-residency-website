"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { SiteDesign } from "@/design-review";
import type { BookingConfig } from "../../_data/booking";
import type { PropertyType } from "../../_data/propertyContent";
import { PropertyBookingForm } from "./PropertyBookingForm";
import { PropertyEnquiryForm } from "./PropertyEnquiryForm";

type Action = "booking" | "enquiry";

export function PropertyActionCard({
  booking,
  design,
  propertyName,
  propertyType,
}: {
  booking: BookingConfig | null;
  design?: SiteDesign;
  propertyName: string;
  propertyType: PropertyType;
}) {
  const t = useTranslations("propertyAction");
  const bookingEnabled = booking !== null;
  const [action, setAction] = useState<Action>(
    bookingEnabled ? "booking" : "enquiry",
  );

  return (
    <aside
      aria-label={t("stayOptions", { propertyName })}
      className="mr-[30px] sm:relative sm:-left-[15px] sm:mx-auto sm:w-full sm:max-w-[470px] xl:static xl:mx-0 xl:w-auto xl:max-w-none xl:pt-10"
    >
      <div className="bg-surface overflow-hidden shadow-[0_5px_30px_rgba(0,0,0,0.15)] xl:sticky xl:top-[100px]">
        <div
          aria-label={t("actions")}
          className="grid grid-cols-2"
          role="group"
        >
          {bookingEnabled ? (
            <ActionTab
              active={action === "booking"}
              onClick={() => setAction("booking")}
            >
              {t("bookNow")}
            </ActionTab>
          ) : null}
          <ActionTab
            active={action === "enquiry"}
            fullWidth={!bookingEnabled}
            onClick={() => setAction("enquiry")}
          >
            {t("enquiry")}
          </ActionTab>
        </div>

        {bookingEnabled ? (
          <div className={action === "booking" ? "p-5" : "hidden"}>
            <h2 className="font-display text-brand text-[23px] leading-7 font-semibold">
              {t("bookTitle")}
            </h2>
            <PropertyBookingForm
              booking={booking}
              design={design}
              propertyName={propertyName}
            />
          </div>
        ) : null}

        <div className={action === "enquiry" ? "p-5" : "hidden"}>
          <h2 className="font-display text-brand text-[23px] leading-7 font-semibold">
            {t("enquiryTitle")}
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
      className={`${fullWidth ? "col-span-2" : ""} cursor-pointer px-4 py-[15px] text-[15px] leading-[17px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand ${active ? "bg-[#00324b] text-white" : "bg-[#f1f1f1] text-[#0c4d7d] hover:bg-[#e5e5e5]"}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
