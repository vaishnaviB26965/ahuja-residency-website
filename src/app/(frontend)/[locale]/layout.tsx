import type { Metadata } from "next";
import {
  Jost,
  Marcellus,
  Shippori_Mincho,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import "../../globals.css";
import "../../design-fonts.css";
import "../../design-system.css";
import { DesignReviewToolbar } from "@/app/_components/DesignReviewToolbar";
import { isPublicLocale, publicLocales } from "@/i18n/locales";
import { metadataBase } from "@/i18n/page-metadata";
import { querySiteSettings } from "@/cms/queries/site-settings";
import { mapCmsSiteShell } from "@/cms/site-settings-data";
import { mapCmsMedia } from "@/cms/media-data";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";
import { DraftPreviewNotice } from "./_components/DraftPreviewNotice";
import "./_components/pattern-page-new.css";
import "./_components/site-new-shell.css";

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

  const settings = await querySiteSettings(locale);

  return {
    description: settings.defaultDescription,
    metadataBase,
    title: settings.defaultTitle,
    ...(settings.shareImage ? { openGraph: { images: [mapCmsMedia(settings.shareImage, "Default share image").url] } } : {}),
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

  // The shared shell reads the request's design query before its first render.
  await connection();
  setRequestLocale(locale);
  const [messages, settings] = await Promise.all([getMessages({ locale }), querySiteSettings(locale)]);

  return (
    <html
      lang={locale}
      className={`${jost.variable} ${marcellus.variable} ${shipporiMincho.variable}`}
    >
      <body className="font-sans">
        <NextIntlClientProvider
          messages={{ navigation: messages.navigation, enquiryUi: messages.enquiryUi }}
        >
          <DraftPreviewNotice locale={locale} />
          <SiteHeader settings={mapCmsSiteShell(settings)} />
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
