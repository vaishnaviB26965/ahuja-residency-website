/** Verified page aliases from WordPress; uncertain property/job targets stay pending. */
const pageAliases = [
  ["/contact", "/contact-us/"],
  ["/picture-gallery", "/our-gallery/"],
  ["/public/hotels", "/hotels/"],
  ["/publicc/picture-gallery", "/our-gallery/"],
  ["/public/managed-housing", "/managed-housing/"],
  ["/public/partners-with-us", "/partner-with-us/"],
  ["/public/news", "/blogs/news/"],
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
