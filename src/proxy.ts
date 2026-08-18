import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { isLocale, isPublicLocale } from "./i18n/locales";
import { routing } from "./i18n/routing";

const routeLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (hasUnpublishedLocalePrefix(request.nextUrl.pathname)) {
    return new NextResponse(null, { status: 404 });
  }

  const englishDestination = unprefixedEnglishDestination(
    request.nextUrl.pathname,
  );

  if (englishDestination) {
    const destination = request.nextUrl.clone();
    destination.pathname = englishDestination;
    return NextResponse.redirect(destination, 308);
  }

  return routeLocale(request);
}

function hasUnpublishedLocalePrefix(pathname: string) {
  const locale = pathname.split("/")[1];

  return Boolean(locale && isLocale(locale) && !isPublicLocale(locale));
}

function unprefixedEnglishDestination(pathname: string) {
  if (pathname === "/en" || pathname === "/en/") {
    return "/";
  }

  if (pathname.startsWith("/en/")) {
    return pathname.slice(3);
  }

  return null;
}

export const config = {
  matcher: "/((?!admin|api|_next|_vercel|.*\\..*).*)",
};
