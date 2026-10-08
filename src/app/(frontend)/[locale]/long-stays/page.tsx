import { permanentRedirect } from "next/navigation";
import { addDesignReviewToHref, resolveDesignReview } from "@/design-review";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/i18n/public-urls.mjs";

type Props = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ design?: string | string[] }>;
};

export default async function LongStaysPage({ params, searchParams }: Props) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  const review = resolveDesignReview(query.design);
  const destination = localizedPath("/service-apartments/", locale);
  permanentRedirect(review.enabled ? addDesignReviewToHref(destination, review.design) : destination);
}
