import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "../_components/PageHero";

export const metadata: Metadata = {
  title: "Thank You - Ahuja Residences",
  robots: { follow: false, index: false },
};

export default function ThankYouPage() {
  return (
    <main id="main-content">
      <PageHero title="Thank You" />
      <section className="relative isolate flex min-h-[540px] items-center justify-center overflow-hidden px-5 py-20 text-center text-white nav:min-h-[690px]">
        <Image
          alt="Ahuja Residences suite kitchen and welcome amenities"
          className="object-cover"
          fill
          sizes="100vw"
          src="https://ahujaresidences.com/wp-content/uploads/2025/05/AR_Fontana_Suite-scaled.webp"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto max-w-[1220px]">
          <h2 className="font-display text-[2rem] leading-[1.2] font-normal sm:text-[2.75rem] nav:text-[3.75rem]">
            Thank You for Your Enquiry! Our Team Will Get Back to You Shortly
            to Help Plan Your Perfect Stay.
          </h2>
          <Link
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded-full border border-white px-7 font-semibold transition-colors hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            href="/"
          >
            Return Home
          </Link>
        </div>
      </section>
    </main>
  );
}
