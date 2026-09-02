import type { Metadata } from "next";
import { Jost, Marcellus } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import "../globals.css";
import { DesignReviewToolbar } from "@/app/_components/DesignReviewToolbar";
import { messagesByLocale } from "@/i18n/messages";
import { metadataBase } from "@/i18n/page-metadata";

const jost = Jost({
  preload: false,
  subsets: ["latin"],
  variable: "--font-site-sans",
});
const marcellus = Marcellus({
  preload: false,
  subsets: ["latin"],
  variable: "--font-site-display",
  weight: "400",
});

export const metadata: Metadata = { metadataBase };

export default function WebStoriesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  setRequestLocale("en");
  const messages = messagesByLocale.en;

  return (
    <html lang="en" className={`${jost.variable} ${marcellus.variable}`}>
      <body className="font-sans">
        <NextIntlClientProvider
          locale="en"
          messages={{ navigation: messages.navigation }}
        >
          <Suspense fallback={null}>
            <DesignReviewToolbar locale="en" />
          </Suspense>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
