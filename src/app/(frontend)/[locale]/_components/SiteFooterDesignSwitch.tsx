"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

import { resolveDesignReviewValues } from "@/design-review";

export function SiteFooterDesignSwitch({
  current,
  redesign,
}: {
  current: ReactNode;
  redesign: ReactNode;
}) {
  const searchParams = useSearchParams();
  const review = resolveDesignReviewValues(searchParams.getAll("design"));

  return review.enabled && review.design === "new" ? redesign : current;
}
