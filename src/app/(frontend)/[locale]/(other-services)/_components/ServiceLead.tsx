import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { ServiceEnquiryForm } from "./ServiceEnquiryForm";

export async function ServiceLead({
  children,
  label,
  locale,
  title,
  variant,
}: {
  children: ReactNode;
  label: string;
  locale: Locale;
  title: string;
  variant: "managed" | "partner";
}) {
  const managed = variant === "managed";
  const t = await getTranslations({ locale, namespace: "serviceEnquiry" });

  return (
    <>
      <div
        className={`service-lead-label flex items-center justify-center px-5 ${
          managed ? "min-h-20 mb-[30px]" : "min-h-[90px] mb-5"
        } nav:mt-[70px] nav:mb-[70px] nav:min-h-[50px] min-[1366px]:mt-10 ${
          managed ? "min-[1366px]:mb-5" : "min-[1366px]:mb-[10px]"
        }`}
      >
        <p className="font-display text-brand text-center text-xl font-normal nav:text-[30px]">
          {label}
        </p>
      </div>
      <section
        className={`service-lead-panel mx-auto grid max-w-[1440px] gap-5 px-5 pb-5 text-center sm:px-10 nav:grid-cols-2 nav:pt-0 nav:pb-0 nav:text-left ${
          managed
            ? "nav:min-h-[538px] nav:gap-0"
            : "nav:min-h-[518px] nav:gap-5"
        }`}
      >
        <div
          className={`flex flex-col justify-center ${
            managed ? "nav:-translate-y-2 nav:px-[10px]" : ""
          }`}
        >
          <h2
            className={`font-display text-brand leading-[1.1] font-normal ${
              managed ? "text-[29.6912px]" : "text-[25.9798px] nav:text-[29.6912px]"
            }`}
          >
            {title}
          </h2>
          <div
            className={`mt-5 space-y-5 text-[#333] nav:mt-6 ${
              managed
                ? "relative top-[21px] text-base leading-[1.7] nav:top-4"
                : "text-sm leading-[1.7] nav:text-base"
            }`}
          >
            {children}
          </div>
        </div>
        <ServiceEnquiryForm
          compact={managed}
          kind={managed ? "managed-housing" : "partner"}
          content={{
            apartment: t("apartment"),
            ariaLabel: t("ariaLabel"),
            emailLabel: t("emailLabel"),
            emailPlaceholder: t("emailPlaceholder"),
            fullName: t("fullName"),
            hotel: t("hotel"),
            message: t("message"),
            phone: t("phone"),
            routingNotice: t.rich("routingNotice", {
              phone: (chunks) => (
                <a className="text-brand underline" href="tel:+918899770770">
                  {chunks}
                </a>
              ),
            }),
            service: t("service"),
            services: t("services"),
            submit: t("submit"),
            suites: t("suites"),
          }}
        />
      </section>
    </>
  );
}
