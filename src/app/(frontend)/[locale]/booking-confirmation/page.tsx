import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../_components/PageHero";

export const metadata: Metadata = {
  title: "Booking Confirmation - Ahuja Residences",
  robots: { follow: false, index: false },
};

export default function BookingConfirmationPage() {
  return (
    <main id="main-content">
      <PageHero title="Booking Confirmation" />
      <section className="bg-[#f4f4ef] px-5 py-20 sm:px-8 nav:py-28">
        <div className="mx-auto max-w-[760px] border border-rule bg-white px-6 py-12 text-center shadow-[0_12px_35px_rgba(0,0,0,0.08)] sm:px-12">
          <h2 className="font-display text-[2rem] leading-tight font-normal text-brand sm:text-[2.5rem]">
            We Can&apos;t Display a Booking Confirmation Yet
          </h2>
          <p className="mx-auto mt-6 max-w-[620px] text-base leading-7 text-muted sm:text-lg">
            This website is not connected to the reservation provider, so it
            cannot verify a booking reference, payment, price, or availability.
          </p>
          <p className="mx-auto mt-4 max-w-[620px] text-base leading-7 text-muted sm:text-lg">
            If you completed a booking elsewhere, please use the confirmation
            sent by that provider or contact our reservations team.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href="tel:+918899770770"
            >
              Call +91 8899770770
            </a>
            <Link
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand px-7 font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              href="/contact-us/"
            >
              Contact Reservations
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
