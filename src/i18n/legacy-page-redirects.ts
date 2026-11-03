/** Verified aliases and owner-approved property retirements. */
const pageAliases = [
  ["/contact", "/contact-us/"],
  ["/picture-gallery", "/our-gallery/"],
  ["/public/hotels", "/hotels/"],
  ["/publicc/picture-gallery", "/our-gallery/"],
  ["/public/managed-housing", "/managed-housing/"],
  ["/public/partners-with-us", "/partner-with-us/"],
  ["/public/news", "/blogs/news/"],
  ["/hotels/ahuja-residency-cybercity-2", "/hotels/gurugram/"],
  ["/hotels/ahuja-residency-dlf-phase-2", "/hotels/gurugram/"],
  ["/hotels/ahuja-residency-cyber-city-1", "/hotels/gurugram/"],
  ["/hotels/ahuja-residency-parklane", "/hotels/gurugram/"],
  ["/hotels/ahuja-residences-cybercity-2", "/hotels/gurugram/"],
  ["/hotels/ahuja-residences-dlf-phase-2", "/hotels/gurugram/"],
  ["/hotels/ahuja-residences-cyber-city-1", "/hotels/gurugram/"],
  ["/hotels/ahuja-residences-parklane", "/hotels/gurugram/"],
  ["/service/ahuja-residences-cyber-city-1", "/hotels/gurugram/"],
] as const;

export const legacyPageRedirects = pageAliases.flatMap(([source, destination]) =>
  ["", "/ja"].flatMap((locale) =>
    ["", "/"].map((slash) => ({
      source: `${locale}${source}${slash}`,
      destination: `${locale}${destination}`,
      permanent: true,
    })),
  ),
);
