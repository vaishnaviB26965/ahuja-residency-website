import type { Metadata } from "next";
import { Archivo, Jost, Marcellus, Newsreader } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import "../globals.css";
import "../design-fonts.css";
import "../(frontend)/[locale]/_components/site-new-shell.css";
import { DesignReviewToolbar } from "@/app/_components/DesignReviewToolbar";
import { messagesByLocale } from "@/i18n/messages";
import { metadataBase } from "@/i18n/page-metadata";

const jost = Jost({
  display: "swap",
  preload: false,
  subsets: ["latin"],
  variable: "--font-jost",
});
const marcellus = Marcellus({
  display: "swap",
  preload: false,
  subsets: ["latin"],
  variable: "--font-marcellus",
  weight: "400",
});
const archivo = Archivo({
  display: "swap",
  preload: false,
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-archivo",
});
const newsreader = Newsreader({
  axes: ["opsz"],
  display: "swap",
  preload: false,
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = { metadataBase };

export default function WebStoriesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  setRequestLocale("en");
  const messages = messagesByLocale.en;

  return (
    <html
      lang="en"
      className={`${jost.variable} ${marcellus.variable} ${archivo.variable} ${newsreader.variable}`}
    >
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
