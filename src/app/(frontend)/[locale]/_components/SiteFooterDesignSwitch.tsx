"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";

import { resolveDesignReviewValues } from "@/design-review";

function SiteFooterVariant({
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

export function SiteFooterDesignSwitch({
  current,
  redesign,
}: {
  current: ReactNode;
  redesign: ReactNode;
}) {
  return (
    <Suspense fallback={current}>
      <SiteFooterVariant current={current} redesign={redesign} />
    </Suspense>
  );
}
