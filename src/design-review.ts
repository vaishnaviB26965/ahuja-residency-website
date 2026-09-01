export const siteDesigns = ["current", "new"] as const;

export type SiteDesign = (typeof siteDesigns)[number];

export type DesignReview = {
  design: SiteDesign;
  enabled: boolean;
};

export function resolveDesignReview(
  value: string | readonly string[] | undefined,
): DesignReview {
  if (value === "current" || value === "new") {
    return { design: value, enabled: true };
  }

  return { design: "current", enabled: false };
}

export function resolveDesignReviewValues(
  values: readonly string[],
): DesignReview {
  if (values.length === 0) {
    return resolveDesignReview(undefined);
  }

  return resolveDesignReview(values.length === 1 ? values[0] : values);
}

export function addDesignReviewToHref(
  href: string,
  design: SiteDesign,
): string {
  const hashIndex = href.indexOf("#");
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex);
  const pathAndQuery = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const queryIndex = pathAndQuery.indexOf("?");
  const pathname =
    queryIndex === -1 ? pathAndQuery : pathAndQuery.slice(0, queryIndex);
  const params = new URLSearchParams(
    queryIndex === -1 ? "" : pathAndQuery.slice(queryIndex + 1),
  );
  params.set("design", design);

  return `${pathname}?${params.toString()}${hash}`;
}
