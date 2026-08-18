import type { Metadata } from "next";
import { Jost, Marcellus } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../../globals.css";
import { isPublicLocale, publicLocales } from "@/i18n/locales";
import { metadataBase } from "@/i18n/page-metadata";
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

export function generateStaticParams() {
  return publicLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isPublicLocale(locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "site" });

  return {
    description: t("description"),
    metadataBase,
    title: t("name"),
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isPublicLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });

  return (
    <html lang={locale} className={`${jost.variable} ${marcellus.variable}`}>
      <body className="font-sans">
        <NextIntlClientProvider
          messages={{ navigation: messages.navigation }}
        >
          <SiteHeader />
          {children}
          <SiteFooter locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
