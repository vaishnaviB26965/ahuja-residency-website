import type { Metadata } from "next";
import {
  Archivo,
  Newsreader,
  Shippori_Mincho,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "../../globals.css";
import { DesignReviewToolbar } from "@/app/_components/DesignReviewToolbar";
import { isPublicLocale, publicLocales } from "@/i18n/locales";
import { metadataBase } from "@/i18n/page-metadata";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";

const archivo = Archivo({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-archivo",
});

const newsreader = Newsreader({
  axes: ["opsz"],
  display: "swap",
  subsets: ["latin"],
  variable: "--font-newsreader",
});

const shipporiMincho = Shippori_Mincho({
  adjustFontFallback: false,
  display: "swap",
  fallback: ["Yu Mincho", "Hiragino Mincho ProN", "serif"],
  preload: false,
  subsets: ["latin"],
  variable: "--font-shippori-mincho",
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
    <html
      lang={locale}
      className={`${archivo.variable} ${newsreader.variable} ${shipporiMincho.variable}`}
    >
      <body className="font-sans">
        <NextIntlClientProvider
          messages={{ navigation: messages.navigation }}
        >
          <SiteHeader />
          <Suspense fallback={null}>
            <DesignReviewToolbar locale={locale} />
          </Suspense>
          {children}
          <SiteFooter locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
