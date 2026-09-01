import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { resolveDesignReviewValues } from "./design-review";
import { isLocale, isPublicLocale } from "./i18n/locales";
import { getLegacyTestimonialDestination } from "./i18n/legacy-testimonial-redirects";
import {
  canonicalEnglishWebStoryLocation,
  unprefixedEnglishLocation,
} from "./i18n/public-urls.mjs";
import { routing } from "./i18n/routing";

const routeLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (hasUnpublishedLocalePrefix(request.nextUrl.pathname)) {
    return new NextResponse(null, { status: 404 });
  }

  const testimonialDestination = getLegacyTestimonialDestination(
    request.nextUrl.pathname,
    request.nextUrl.searchParams,
  );
  if (testimonialDestination) {
    return permanentPublicRedirect(request, testimonialDestination);
  }

  const englishDestination = unprefixedEnglishLocation(
    request.nextUrl.pathname,
    request.nextUrl.search,
  );

  if (englishDestination) {
    return permanentPublicRedirect(request, englishDestination);
  }

  const canonicalStoryDestination = canonicalEnglishWebStoryLocation(
    request.nextUrl.pathname,
    request.nextUrl.search,
  );

  if (canonicalStoryDestination) {
    return permanentPublicRedirect(request, canonicalStoryDestination);
  }

  if (isEnglishOnlyWebStoryPath(request.nextUrl.pathname)) {
    return applyDesignReviewIndexing(request, NextResponse.next());
  }

  return applyDesignReviewIndexing(request, routeLocale(request));
}

function applyDesignReviewIndexing(
  request: NextRequest,
  response: NextResponse,
) {
  const review = resolveDesignReviewValues(
    request.nextUrl.searchParams.getAll("design"),
  );

  if (review.enabled) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

function permanentPublicRedirect(request: NextRequest, location: string) {
  const destination = new URL(location, request.nextUrl);
  const forwardedHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const forwardedProtocol = request.headers.get("x-forwarded-proto");

  if (forwardedHost) destination.host = forwardedHost;
  if (forwardedProtocol) destination.protocol = forwardedProtocol;

  return NextResponse.redirect(destination, 308);
}

function hasUnpublishedLocalePrefix(pathname: string) {
  const locale = pathname.split("/")[1];

  return Boolean(locale && isLocale(locale) && !isPublicLocale(locale));
}

function isEnglishOnlyWebStoryPath(pathname: string) {
  return pathname === "/web-stories" || pathname.startsWith("/web-stories/");
}

export const config = {
  matcher: "/((?!admin|api|_next|_vercel|.*\\..*).*)",
};
