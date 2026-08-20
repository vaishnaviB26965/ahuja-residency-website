import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { isLocale, isPublicLocale } from "./i18n/locales";
import { unprefixedEnglishLocation } from "./i18n/public-urls.mjs";
import { routing } from "./i18n/routing";

const routeLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (hasUnpublishedLocalePrefix(request.nextUrl.pathname)) {
    return new NextResponse(null, { status: 404 });
  }

  const englishDestination = unprefixedEnglishLocation(
    request.nextUrl.pathname,
    request.nextUrl.search,
  );

  if (englishDestination) {
    const destination = new URL(englishDestination, request.nextUrl);
    const forwardedHost =
      request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    const forwardedProtocol = request.headers.get("x-forwarded-proto");

    if (forwardedHost) destination.host = forwardedHost;
    if (forwardedProtocol) destination.protocol = forwardedProtocol;

    return NextResponse.redirect(destination, 308);
  }

  return routeLocale(request);
}

function hasUnpublishedLocalePrefix(pathname: string) {
  const locale = pathname.split("/")[1];

  return Boolean(locale && isLocale(locale) && !isPublicLocale(locale));
}

export const config = {
  matcher: "/((?!admin|api|_next|_vercel|.*\\..*).*)",
};
