const legacyTestimonialDestinations = {
  "ahuja-residences-cyber-city-1": "/hotels/ahuja-residency-cyber-city-1/",
  "ahuja-residences-cybercity-2": "/hotels/ahuja-residency-cybercity-2/",
  "ahuja-residences-dlf-phase-2": "/hotels/ahuja-residency-dlf-phase-2/",
  "ahuja-residences-noida": "/hotels/ahuja-residency-noida/",
  "ahuja-residences-parklane": "/hotels/ahuja-residency-parklane/",
  "ahuja-residences-sunder-nagar": "/hotels/ahuja-residency-sunder-nagar/",
  "ahuja-residency-city-centre": "/hotels/ahuja-residency-city-centre/",
  "ahuja-residency-mayfield-garden": "/hotels/ahuja-residency-mayfield-garden/",
  "air-by-ahuja-residences": "/hotels/air-by-ahuja-residences/",
  "ar-suites-fontana-bay": "/hotels/ar-suites-fontana-bay/",
  "ar-suites-jewels-royale": "/hotels/ar-suites-jewels-royale/",
  "ar-suites-klj-square-gurugram": "/hotels/ar-suites-klj-square/",
} as const;

export function getLegacyTestimonialDestination(
  pathname: string,
  searchParams: URLSearchParams,
) {
  if (pathname !== "/") return;

  const category = searchParams.get("ktspcategory");
  return category && category in legacyTestimonialDestinations
    ? legacyTestimonialDestinations[
        category as keyof typeof legacyTestimonialDestinations
      ]
    : undefined;
}

export const legacyTestimonialRedirectCount = Object.keys(
  legacyTestimonialDestinations,
).length;
