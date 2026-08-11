import type { Metadata } from "next";
import { Jost, Marcellus } from "next/font/google";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../../globals.css";
import { isLocale } from "@/i18n/locales";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
});

const marcellus = Marcellus({
  subsets: ["latin"],
  variable: "--font-marcellus",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Ahuja Residences",
  description:
    "A new brand-owned website for Ahuja Residences is in development.",
};

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // Japanese stays unavailable until a later, fully translated release slice.
  if (!isLocale(locale) || locale !== "en") {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${jost.variable} ${marcellus.variable}`}>
      <body className="font-sans">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
