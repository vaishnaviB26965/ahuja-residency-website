import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { routing } from "./i18n/routing";

const routeLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (isJapanesePath(request.nextUrl.pathname)) {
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

function isJapanesePath(pathname: string) {
  return pathname === "/ja" || pathname.startsWith("/ja/");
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
