import { messagesByLocale } from "@/i18n/messages";
import { metadataBase } from "@/i18n/page-metadata";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Jost, Marcellus } from "next/font/google";
import "../(frontend)/[locale]/_components/site-new-shell.css";
import "../design-system.css";
import "../globals.css";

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
export const metadata: Metadata = { metadataBase };

export default function WebStoriesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  setRequestLocale("en");
  const messages = messagesByLocale.en;

  return (
    <html
      lang="en"
      className={`${jost.variable} ${marcellus.variable}`}
    >
      <body className="font-sans">
        <NextIntlClientProvider
          locale="en"
          messages={{ navigation: messages.navigation }}
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
