export const homeDesigns = ["current", "new"] as const;

export type HomeDesign = (typeof homeDesigns)[number];

export type HomeDesignReview = {
  design: HomeDesign;
  enabled: boolean;
};

export function resolveHomeDesign(
  value: string | string[] | undefined,
): HomeDesignReview {
  if (value === "current" || value === "new") {
    return { design: value, enabled: true };
  }

  return { design: "current", enabled: false };
}
