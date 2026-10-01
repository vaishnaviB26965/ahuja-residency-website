export const campaignParameterNames = [
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid",
] as const;

export type CampaignParameters = Partial<Record<(typeof campaignParameterNames)[number], string>>;

/** Allowlisted current-URL attribution only. Does not persist or enable tracking. */
export function readCampaignParameters(params: URLSearchParams): CampaignParameters {
  const values: CampaignParameters = {};
  for (const key of campaignParameterNames) {
    const value = params.get(key)?.trim();
    if (value && value.length <= 200 && !/[\u0000-\u001f\u007f]/.test(value)) values[key] = value;
  }
  return values;
}
