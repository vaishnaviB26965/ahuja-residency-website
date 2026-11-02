"use client";

import { useId, useState } from "react";

export function DirectorBiographyNew({
  biography,
  name,
  moreLabel,
  lessLabel,
  children,
}: {
  biography: string;
  name: string;
  moreLabel: string;
  lessLabel: string;
  children?: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const label = expanded ? lessLabel : moreLabel;

  if (!biography) {
    return children ? <div className="about-new-board-actions">{children}</div> : null;
  }

  return (
    <>
      <p className="about-new-board-biography" data-expanded={expanded} id={id}>
        {biography}
      </p>
      <div className="about-new-board-actions">
        <button
          aria-controls={id}
          aria-expanded={expanded}
          aria-label={`${name}: ${label}`}
          onClick={() => setExpanded((value) => !value)}
          type="button"
        >
          {label}
        </button>
        {children}
      </div>
    </>
  );
}
